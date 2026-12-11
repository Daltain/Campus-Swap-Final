import { Router } from 'express'
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  markProductSold,
} from '../controllers/product.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/products', getProducts)
router.get('/products/:id', getProductById)

router.post('/products', authenticate, createProduct)
router.put('/products/:id', authenticate, updateProduct)
router.delete('/products/:id', authenticate, deleteProduct)
router.patch('/products/:id/sold', authenticate, markProductSold)

export default router
