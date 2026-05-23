import { unlink } from 'node:fs/promises'
import { join } from 'node:path'
import { and, eq } from 'drizzle-orm'
import { db } from '../../database'
import { images } from '../../database/schema'
import { requireAuth } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const user = requireAuth(event)
  const id = parseInt(getRouterParam(event, 'id')!)

  const image = db
    .select()
    .from(images)
    .where(and(eq(images.id, id), eq(images.userId, user.userId)))
    .get()

  if (!image) {
    throw createError({ statusCode: 404, statusMessage: '图片不存在' })
  }

  try {
    await unlink(join('public', image.filePath))
    if (image.sourceImagePath) {
      await unlink(join('public', image.sourceImagePath))
    }
  } catch {}

  db.delete(images).where(eq(images.id, id)).run()

  return { ok: true }
})
