import bcrypt from 'bcryptjs'
import { Pool } from 'pg'
import { signToken } from '../utils/jwt.js'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

const SALT_ROUNDS = 10

export function safeUser(user) {
  const { password, ...rest } = user
  return rest
}

export async function registerUser({ name, email, password, studentId, department }) {
  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required.')
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address.')
  }

  const { rows: [existing] } = await pool.query(
    'SELECT id FROM users WHERE email = $1 LIMIT 1',
    [email.toLowerCase()]
  )
  if (existing) {
    throw new Error('An account with this email already exists.')
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)

  const { rows: [user] } = await pool.query(
    `INSERT INTO users (name, email, password, student_id, department, role)
     VALUES ($1, $2, $3, $4, $5, 'student')
     RETURNING id, name, email, student_id, department, role, created_at, updated_at`,
    [name, email.toLowerCase(), hashedPassword, studentId || '', department || '']
  )

  const token = signToken({ userId: user.id, role: user.role })

  return { user: safeUser(user), token }
}

export async function loginUser({ email, password }) {
  if (!email || !password) {
    throw new Error('Email and password are required.')
  }

  const { rows: [user] } = await pool.query(
    'SELECT id, name, email, password, student_id, department, role FROM users WHERE email = $1 LIMIT 1',
    [email.toLowerCase()]
  )
  if (!user) {
    throw new Error('Invalid email or password.')
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new Error('Invalid email or password.')
  }

  const token = signToken({ userId: user.id, role: user.role })

  return { user: safeUser(user), token }
}

export async function getCurrentUser(userId) {
  const { rows: [user] } = await pool.query(
    'SELECT id, name, email, student_id, department, role FROM users WHERE id = $1 LIMIT 1',
    [userId]
  )
  if (!user) {
    throw new Error('User not found.')
  }

  return safeUser(user)
}

process.on('exit', () => pool.end())
