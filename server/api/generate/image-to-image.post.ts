import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { eq, sql } from 'drizzle-orm'
import { db } from '../../database'
import { images, users } from '../../database/schema'
import { requireAuth } from '../../utils/auth'
import { useOpenAI } from '../../utils/openai'

export default defineEventHandler(async (event) => {
  const user = requireAuth(event)

  const formData = await readMultipartFormData(event)
  if (!formData) {
    throw createError({ statusCode: 400, statusMessage: '无效的表单数据' })
  }

  let prompt = ''
  let size = '1024x1024'
  let quality = 'auto'
  let n = 1
  let imageBuffer: Buffer | null = null
  let maskBuffer: Buffer | null = null
  let sourceFilename = ''

  for (const field of formData) {
    if (field.name === 'prompt') prompt = field.data.toString()
    else if (field.name === 'size') size = field.data.toString()
    else if (field.name === 'quality') quality = field.data.toString()
    else if (field.name === 'n') n = Math.min(parseInt(field.data.toString()) || 1, 4)
    else if (field.name === 'image') imageBuffer = field.data
    else if (field.name === 'mask') maskBuffer = field.data
  }

  if (!prompt?.trim()) {
    throw createError({ statusCode: 400, statusMessage: '请输入描述' })
  }
  if (!imageBuffer) {
    throw createError({ statusCode: 400, statusMessage: '请上传图片' })
  }

  const config = useRuntimeConfig()
  const creditsConfig = config.public.credits as { costI2i: number }
  const costPerImage = creditsConfig.costI2i || 3
  const totalCost = costPerImage * n

  // Check credits
  const currentUser = db.select({ credits: users.credits })
    .from(users)
    .where(eq(users.id, user.userId))
    .get()

  if (!currentUser || currentUser.credits < totalCost) {
    throw createError({
      statusCode: 402,
      statusMessage: `积分不足，需要 ${totalCost} 积分，当前余额 ${currentUser?.credits || 0}`,
    })
  }

  sourceFilename = `src-${randomUUID()}.png`
  const sourcePath = join('public', 'uploads', sourceFilename)
  await writeFile(sourcePath, imageBuffer)

  const openai = useOpenAI()
  const imageFile = new File([imageBuffer], 'image.png', { type: 'image/png' })

  const editParams: Parameters<typeof openai.images.edit>[0] = {
    model: 'gpt-image-1',
    image: imageFile,
    prompt,
    size: size as '1024x1024' | '1536x1024' | '1024x1536',
    quality: quality as 'low' | 'medium' | 'high' | 'auto',
  }

  if (maskBuffer) {
    editParams.mask = new File([maskBuffer], 'mask.png', { type: 'image/png' })
  }

  const response = await openai.images.edit(editParams)

  // Deduct credits after successful generation
  db.update(users)
    .set({ credits: sql`${users.credits} - ${totalCost}` })
    .where(eq(users.id, user.userId))
    .run()

  const results = []

  for (const item of response.data) {
    const filename = `${randomUUID()}.png`
    const filePath = join('public', 'uploads', filename)
    const buffer = Buffer.from(item.b64_json!, 'base64')
    await writeFile(filePath, buffer)

    const record = db.insert(images).values({
      userId: user.userId,
      type: 'image-to-image',
      prompt,
      size,
      quality,
      filePath: `/uploads/${filename}`,
      sourceImagePath: `/uploads/${sourceFilename}`,
      creditsCost: costPerImage,
    }).returning().get()

    results.push(record)
  }

  // Return updated credits balance
  const updatedUser = db.select({ credits: users.credits })
    .from(users)
    .where(eq(users.id, user.userId))
    .get()

  return {
    images: results,
    creditsUsed: totalCost,
    creditsRemaining: updatedUser?.credits || 0,
  }
})
