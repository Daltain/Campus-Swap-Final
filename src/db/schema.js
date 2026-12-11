import { pgTable, serial, text, timestamp, integer, numeric, pgEnum, unique } from 'drizzle-orm/pg-core'

export const userRoleEnum = pgEnum('user_role', ['student', 'admin'])
export const productConditionEnum = pgEnum('product_condition', ['Like New', 'Good', 'Fair'])
export const productStatusEnum = pgEnum('product_status', ['active', 'sold'])
export const inquiryStatusEnum = pgEnum('inquiry_status', ['pending', 'accepted', 'rejected'])

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  studentId: text('student_id'),
  department: text('department'),
  role: userRoleEnum('role').default('student').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  price: numeric('price', { precision: 10, scale: 2 }).notNull().default('0'),
  condition: productConditionEnum('condition').default('Good').notNull(),
  image: text('image'),
  sellerId: integer('seller_id').notNull().references(() => users.id),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  status: productStatusEnum('status').default('active').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const favorites = pgTable('favorites', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  productId: integer('product_id').notNull().references(() => products.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  unq: unique().on(table.userId, table.productId),
}))

export const contactMessages = pgTable('contact_messages', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  subject: text('subject'),
  message: text('message').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id),
  buyerId: integer('buyer_id').notNull().references(() => users.id),
  message: text('message').notNull(),
  status: inquiryStatusEnum('status').default('pending').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
