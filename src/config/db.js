import 'dotenv/config'
import { config as dotenvConfig } from 'dotenv'
import path from 'path'
import { Pool } from 'pg'

// Load root .env.local (Neon places DATABASE_URL there)
dotenvConfig({ path: path.resolve(process.cwd(), '..', '.env.local') })

const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

export const pool = new Pool({
  connectionString: DATABASE_URL,
})

export async function checkDatabaseConnection() {
  try {
    const client = await pool.connect()
    client.release()
    console.log('PostgreSQL connected successfully')
  } catch (error) {
    console.error('PostgreSQL connection failed:', error.message)
    throw error
  }
}

export async function closeDatabaseConnection() {
  await pool.end()
}
