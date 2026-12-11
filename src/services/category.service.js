import { Pool } from 'pg'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

export async function getCategories() {
  const { rows } = await pool.query(
    'SELECT id, name, slug, description FROM categories ORDER BY name ASC'
  )
  return rows
}

process.on('exit', () => pool.end())
