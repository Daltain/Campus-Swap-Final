export const up = async (db) => {
  await db.createCollection('users')
  await db.createCollection('categories')
  await db.createCollection('products')
  await db.createCollection('favorites')
  await db.createCollection('contactmessages')

  await db.collection('users').createIndex({ email: 1 }, { unique: true })
  await db.collection('categories').createIndex({ slug: 1 }, { unique: true })
  await db.collection('products').createIndex({ seller: 1 })
  await db.collection('products').createIndex({ category: 1, status: 1 })
  await db.collection('favorites').createIndex({ user: 1, product: 1 }, { unique: true })
}

export const down = async (db) => {
  await db.collection('favorites').drop().catch(() => {})
  await db.collection('products').drop().catch(() => {})
  await db.collection('categories').drop().catch(() => {})
  await db.collection('users').drop().catch(() => {})
  await db.collection('contactmessages').drop().catch(() => {})
}
