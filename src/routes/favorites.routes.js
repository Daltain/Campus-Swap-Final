import { Router } from 'express'
import {
  addFavorite,
  removeFavorite,
  getFavorites,
  isFavorited,
} from '../controllers/favorites.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = Router()

router.post('/favorites', authenticate, addFavorite)
router.delete('/favorites/:productId', authenticate, removeFavorite)
router.get('/favorites', authenticate, getFavorites)
router.get('/favorites/:productId/check', authenticate, isFavorited)

export default router
