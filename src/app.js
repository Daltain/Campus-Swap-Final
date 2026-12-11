import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import healthRoutes from './routes/health.routes.js'
import authRoutes from './routes/auth.routes.js'
import productRoutes from './routes/product.routes.js'
import categoryRoutes from './routes/category.routes.js'
import favoriteRoutes from './routes/favorites.routes.js'
import inquiryRoutes from './routes/inquiries.routes.js'
import { errorHandler } from './middleware/error.middleware.js'
import { env } from './config/env.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(cors({ origin: env.clientOrigin, credentials: true }))
  app.use(express.json())
  app.use(morgan('dev'))

  app.use('/api/v1', healthRoutes)
  app.use('/api/v1', authRoutes)
  app.use('/api/v1', productRoutes)
  app.use('/api/v1', categoryRoutes)
  app.use('/api/v1', favoriteRoutes)
  app.use('/api/v1', inquiryRoutes)

  app.use(errorHandler)

  app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' })
  })

  return app
}
