import { Pool } from 'pg'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

export function safeProduct(product) {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price: Number(product.price),
    condition: product.condition,
    image: product.image,
    sellerId: product.seller_id,
    categoryId: product.category_id,
    status: product.status,
    createdAt: product.created_at,
    updatedAt: product.updated_at,
    seller: product.seller_name ? {
      id: product.seller_id,
      name: product.seller_name,
      email: product.seller_email,
      studentId: product.seller_student_id,
      department: product.seller_department,
    } : undefined,
    category: product.category_name ? {
      id: product.category_id,
      name: product.category_name,
      slug: product.category_slug,
      description: product.category_description,
    } : undefined,
  }
}

export async function getProducts({ search, category, condition, sort, page, limit }) {
  let query = `
    SELECT p.*, u.name as seller_name, u.email as seller_email, u.student_id as seller_student_id, u.department as seller_department,
           c.name as category_name, c.slug as category_slug, c.description as category_description
    FROM products p
    JOIN users u ON p.seller_id = u.id
    JOIN categories c ON p.category_id = c.id
    WHERE p.status = 'active'
  `
  const params = []

  if (search) {
    params.push(`%${search}%`)
    query += ` AND (p.title ILIKE $${params.length} OR p.description ILIKE $${params.length})`
  }

  if (category) {
    params.push(category)
    query += ` AND c.slug = $${params.length}`
  }

  if (condition) {
    params.push(condition)
    query += ` AND p.condition = $${params.length}`
  }

  if (sort === 'price-low') {
    query += ' ORDER BY p.price ASC'
  } else if (sort === 'price-high') {
    query += ' ORDER BY p.price DESC'
  } else {
    query += ' ORDER BY p.created_at DESC'
  }

  const pageNum = Math.max(parseInt(page, 10) || 1, 1)
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100)
  const offset = (pageNum - 1) * limitNum

  params.push(limitNum, offset)
  query += ` LIMIT $${params.length - 1} OFFSET $${params.length}`

  const [products, countResult] = await Promise.all([
    pool.query(query, params),
    pool.query(`SELECT COUNT(*) FROM products p WHERE p.status = 'active'`, []),
  ])

  const total = parseInt(countResult.rows[0].count, 10)

  return {
    products: products.rows.map(safeProduct),
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  }
}

export async function getProductById(id) {
  const { rows: [product] } = await pool.query(
    `SELECT p.*, u.name as seller_name, u.email as seller_email, u.student_id as seller_student_id, u.department as seller_department,
           c.name as category_name, c.slug as category_slug, c.description as category_description
     FROM products p
     JOIN users u ON p.seller_id = u.id
     JOIN categories c ON p.category_id = c.id
     WHERE p.id = $1`,
    [id]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  return safeProduct(product)
}

export async function createProduct({ title, description, price, condition, image, categoryId, userId }) {
  if (!title || !description || price === undefined || !categoryId) {
    throw new Error('Title, description, price, and category are required.')
  }

  const priceNum = Number(price)
  if (isNaN(priceNum) || priceNum < 0) {
    throw new Error('Price must be a non-negative number.')
  }

  const { rows: [category] } = await pool.query('SELECT id FROM categories WHERE id = $1 LIMIT 1', [categoryId])
  if (!category) {
    throw new Error('Invalid category.')
  }

  const { rows: [user] } = await pool.query('SELECT id FROM users WHERE id = $1 LIMIT 1', [userId])
  if (!user) {
    throw new Error('User not found.')
  }

  const { rows: [product] } = await pool.query(
    `INSERT INTO products (title, description, price, condition, image, seller_id, category_id, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'active')
     RETURNING id, title, description, price, condition, image, seller_id, category_id, status, created_at, updated_at`,
    [title, description, priceNum, condition || 'Good', image || '', userId, categoryId]
  )

  return safeProduct(product)
}

export async function updateProduct(id, updates, userId) {
  const { rows: [product] } = await pool.query(
    'SELECT id, seller_id FROM products WHERE id = $1 LIMIT 1',
    [id]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  if (product.seller_id !== userId) {
    throw new Error('You can only edit your own listings.')
  }

  if ('seller' in updates) {
    throw new Error('Cannot change the seller of a product.')
  }

  const setParts = []
  const params = []
  let paramIndex = 1

  if (updates.title !== undefined) {
    setParts.push(`title = $${paramIndex++}`)
    params.push(updates.title)
  }
  if (updates.description !== undefined) {
    setParts.push(`description = $${paramIndex++}`)
    params.push(updates.description)
  }
  if (updates.price !== undefined) {
    const priceNum = Number(updates.price)
    if (isNaN(priceNum) || priceNum < 0) {
      throw new Error('Price must be a non-negative number.')
    }
    setParts.push(`price = $${paramIndex++}`)
    params.push(priceNum)
  }
  if (updates.condition !== undefined) {
    setParts.push(`condition = $${paramIndex++}`)
    params.push(updates.condition)
  }
  if (updates.image !== undefined) {
    setParts.push(`image = $${paramIndex++}`)
    params.push(updates.image)
  }
  if (updates.categoryId !== undefined) {
    const { rows: [category] } = await pool.query(
      'SELECT id FROM categories WHERE id = $1 LIMIT 1',
      [updates.categoryId]
    )
    if (!category) {
      throw new Error('Invalid category.')
    }
    setParts.push(`category_id = $${paramIndex++}`)
    params.push(updates.categoryId)
  }

  if (setParts.length === 0) {
    throw new Error('No fields to update.')
  }

  params.push(id)
  const { rows: [updated] } = await pool.query(
    `UPDATE products SET ${setParts.join(', ')} WHERE id = $${paramIndex} RETURNING id, title, description, price, condition, image, seller_id, category_id, status, created_at, updated_at`,
    params
  )

  return safeProduct(updated)
}

export async function deleteProduct(id, userId) {
  const { rows: [product] } = await pool.query(
    'SELECT id, seller_id FROM products WHERE id = $1 LIMIT 1',
    [id]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  if (product.seller_id !== userId) {
    throw new Error('You can only delete your own listings.')
  }

  await pool.query('DELETE FROM products WHERE id = $1', [id])
  return { id }
}

export async function markProductSold(id, userId) {
  const { rows: [product] } = await pool.query(
    'SELECT id, seller_id FROM products WHERE id = $1 LIMIT 1',
    [id]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  if (product.seller_id !== userId) {
    throw new Error('You can only mark your own listings as sold.')
  }

  const { rows: [updated] } = await pool.query(
    `UPDATE products SET status = 'sold' WHERE id = $1 RETURNING id, title, description, price, condition, image, seller_id, category_id, status, created_at, updated_at`,
    [id]
  )

  return safeProduct(updated)
}

process.on('exit', () => pool.end())
