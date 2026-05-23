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

  const body = await readBody<{
    prompt: string
    size?: string
    quality?: string
    n?: number
  }>(event)

  if (!body.prompt?.trim()) {
    throw createError({ statusCode: 400, statusMessage: '请输入描述' })
  }

  const config = useRuntimeConfig()
  const creditsConfig = config.public.credits as { costT2i: number }
  const costPerImage = creditsConfig.costT2i || 2
  const n = Math.min(body.n || 1, 4)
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

  const openai = useOpenAI()
  const size = body.size || '1024x1024'
  const quality = body.quality || 'auto'

  const response = await openai.images.generate({
    model: 'gpt-image-1',
    prompt: body.prompt,
    size: size as '1024x1024' | '1536x1024' | '1024x1536',
    quality: quality as 'low' | 'medium' | 'high' | 'auto',
    n,
  })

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
      type: 'text-to-image',
      prompt: body.prompt,
      size,
      quality,
      filePath: `/uploads/${filename}`,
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
