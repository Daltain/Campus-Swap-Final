import { Pool } from 'pg'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}
const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

export async function addFavorite(userId, productId) {
  const { rows: [product] } = await pool.query(
    'SELECT id FROM products WHERE id = $1 LIMIT 1',
    [productId]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  try {
    await pool.query(
      `INSERT INTO favorites (user_id, product_id) VALUES ($1, $2)`,
      [userId, productId]
    )
  } catch (e) {
    if (e.code === '23505') {
      throw new Error('Product already in favorites.')
    }
    throw e
  }

  return { userId, productId }
}

export async function removeFavorite(userId, productId) {
  const result = await pool.query(
    'DELETE FROM favorites WHERE user_id = $1 AND product_id = $2 RETURNING id',
    [userId, productId]
  )
  if (result.rows.length === 0) {
    throw new Error('Favorite not found.')
  }

  return { userId, productId }
}

export async function getFavorites(userId) {
  const { rows: favorites } = await pool.query(
    `SELECT p.*, u.name as seller_name, u.email as seller_email, u.student_id as seller_student_id, u.department as seller_department,
           c.name as category_name, c.slug as category_slug, c.description as category_description
     FROM favorites f
     JOIN products p ON f.product_id = p.id
     JOIN users u ON p.seller_id = u.id
     JOIN categories c ON p.category_id = c.id
     WHERE f.user_id = $1
     ORDER BY f.created_at DESC`,
    [userId]
  )

  return favorites.map(row => ({
    id: row.id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    condition: row.condition,
    image: row.image,
    sellerId: row.seller_id,
    categoryId: row.category_id,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    seller: {
      id: row.seller_id,
      name: row.seller_name,
      email: row.seller_email,
      studentId: row.seller_student_id,
      department: row.seller_department,
    },
    category: {
      id: row.category_id,
      name: row.category_name,
      slug: row.category_slug,
      description: row.category_description,
    },
  }))
}

export async function isFavorited(userId, productId) {
  const { rows: [result] } = await pool.query(
    'SELECT id FROM favorites WHERE user_id = $1 AND product_id = $2 LIMIT 1',
    [userId, productId]
  )
  return !!result
}

process.on('exit', () => pool.end())
