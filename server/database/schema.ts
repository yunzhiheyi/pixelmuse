import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role').default('设计师'),
  credits: integer('credits').notNull().default(500),
  trialExpiresAt: integer('trial_expires_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export const images = sqliteTable('images', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  type: text('type', { enum: ['text-to-image', 'image-to-image'] }).notNull(),
  prompt: text('prompt').notNull(),
  size: text('size').notNull().default('1024x1024'),
  quality: text('quality').notNull().default('auto'),
  filePath: text('file_path').notNull(),
  sourceImagePath: text('source_image_path'),
  creditsCost: integer('credits_cost').notNull().default(0),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})
