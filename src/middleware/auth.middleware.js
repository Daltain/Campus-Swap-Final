import { extractTokenFromHeader, verifyToken } from '../utils/jwt.js'
import { Pool } from 'pg'

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}
const pool = new Pool({ connectionString: DATABASE_URL, max: 5 })

export async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization
    const token = extractTokenFromHeader(authHeader)

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is required.',
      })
    }

    const decoded = verifyToken(token)

    const { rows: [user] } = await pool.query(
      'SELECT id, email, role FROM users WHERE id = $1 LIMIT 1',
      [decoded.userId]
    )
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found.',
      })
    }

    const u = user
    req.user = {
      userId: u.id,
      email: u.email,
      role: u.role,
    }

    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token has expired.',
      })
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.',
      })
    }

    return res.status(401).json({
      success: false,
      message: 'Authentication failed.',
    })
  }
}

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions.',
      })
    }

    next()
  }
}

process.on('exit', () => pool.end())
