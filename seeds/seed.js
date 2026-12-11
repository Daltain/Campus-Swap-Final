import 'dotenv/config'
import { config as dotenvConfig } from 'dotenv'
import path from 'path'
import { Pool } from 'pg'

dotenvConfig({ path: path.resolve(process.cwd(), '..', '.env.local') })

const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({ connectionString: DATABASE_URL, max: 1 })

const defaultCategories = [
  { name: 'Books', slug: 'books', description: 'Second-hand textbooks, guides and notes.' },
  { name: 'Electronics', slug: 'electronics', description: 'Arduino kits, headphones, gadgets.' },
  { name: 'Calculators', slug: 'calculators', description: 'Scientific and graphing calculators.' },
  { name: 'Accessories', slug: 'accessories', description: 'Backpacks, bottles and desk essentials.' },
  { name: 'Clothing', slug: 'clothing', description: 'Student clothing and apparel.' },
  { name: 'Furniture', slug: 'furniture', description: 'Dorm furniture and home essentials.' },
]

async function seed() {
  const client = await pool.connect()
  try {
    for (const cat of defaultCategories) {
      const existing = await client.query(
        'SELECT id FROM categories WHERE slug = $1 LIMIT 1',
        [cat.slug]
      )
      if (existing.rows.length === 0) {
        await client.query(
          'INSERT INTO categories (name, slug, description) VALUES ($1, $2, $3)',
          [cat.name, cat.slug, cat.description]
        )
        console.log(`Seeded category: ${cat.name}`)
      } else {
        console.log(`Category already exists: ${cat.name}`)
      }
    }
    console.log('Seed complete')
  } finally {
    client.release()
    await pool.end()
  }
  process.exit(0)
}

seed().catch((e) => {
  console.error('Seed error:', e.message)
  process.exit(1)
})
