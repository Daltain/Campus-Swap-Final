import { Pool } from 'pg'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}
const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

export async function createInquiry({ productId, buyerId, message }) {
  if (!productId || !buyerId || !message) {
    throw new Error('Product, buyer, and message are required.')
  }

  const { rows: [product] } = await pool.query(
    'SELECT id, seller_id FROM products WHERE id = $1 LIMIT 1',
    [productId]
  )
  if (!product) {
    throw new Error('Product not found.')
  }

  const { rows: [inquiry] } = await pool.query(
    `INSERT INTO inquiries (product_id, buyer_id, message, status)
     VALUES ($1, $2, $3, 'pending')
     RETURNING id, product_id, buyer_id, message, status, created_at`,
    [productId, buyerId, message]
  )

  return inquiry
}

export async function getInquiries(userId, role) {
  let query
  let params

  if (role === 'admin') {
    query = `
      SELECT i.*, p.title as product_title, u.name as buyer_name, u.email as buyer_email
      FROM inquiries i
      JOIN products p ON i.product_id = p.id
      JOIN users u ON i.buyer_id = u.id
      ORDER BY i.created_at DESC
    `
    params = []
  } else {
    query = `
      SELECT i.*, p.title as product_title, u.name as buyer_name, u.email as buyer_email
      FROM inquiries i
      JOIN products p ON i.product_id = p.id
      JOIN users u ON i.buyer_id = u.id
      WHERE i.buyer_id = $1 OR p.seller_id = $1
      ORDER BY i.created_at DESC
    `
    params = [userId]
  }

  const { rows: inquiries } = await pool.query(query, params)
  return inquiries
}

export async function updateInquiryStatus(inquiryId, status, userId) {
  if (!['pending', 'accepted', 'rejected'].includes(status)) {
    throw new Error('Invalid status.')
  }

  const { rows: [inquiry] } = await pool.query(
    `SELECT i.*, p.seller_id FROM inquiries i
     JOIN products p ON i.product_id = p.id
     WHERE i.id = $1`,
    [inquiryId]
  )
  if (!inquiry) {
    throw new Error('Inquiry not found.')
  }

  if (inquiry.seller_id !== userId) {
    throw new Error('Only the seller can update inquiry status.')
  }

  const { rows: [updated] } = await pool.query(
    `UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING id, product_id, buyer_id, message, status, created_at`,
    [status, inquiryId]
  )

  return updated
}

process.on('exit', () => pool.end())
