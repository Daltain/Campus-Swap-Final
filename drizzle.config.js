import { readFileSync } from 'fs'
import path from 'path'
import { defineConfig } from 'drizzle-kit'

function loadDbUrl() {
  try {
    const envLocal = readFileSync(path.resolve(process.cwd(), '..', '.env.local'), 'utf-8')
    const line = envLocal.split('\n').find(l => l.startsWith('DATABASE_URL='))
    if (line) return line.split('=').slice(1).join('=')
  } catch {}
  return process.env.DATABASE_URL
}

const url = loadDbUrl()
console.log('DEBUG: DATABASE_URL loaded:', url ? url.substring(0, 30) : 'NOT SET')

export default defineConfig({
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: url,
  },
  verbose: true,
  strict: true,
})
