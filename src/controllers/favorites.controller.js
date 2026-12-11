import {
  addFavorite as addFavoriteService,
  removeFavorite as removeFavoriteService,
  getFavorites as getFavoritesService,
  isFavorited as isFavoritedService,
} from '../services/favorites.service.js'

export async function addFavorite(req, res, next) {
  try {
    const userId = req.user.userId
    const { productId } = req.body

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required.',
      })
    }

    await addFavoriteService(userId, productId)

    res.status(201).json({
      success: true,
      message: 'Product added to favorites.',
      data: { userId, productId },
    })
  } catch (error) {
    next(error)
  }
}

export async function removeFavorite(req, res, next) {
  try {
    const userId = req.user.userId
    const { productId } = req.params

    await removeFavoriteService(userId, productId)

    res.status(200).json({
      success: true,
      message: 'Product removed from favorites.',
      data: { userId, productId },
    })
  } catch (error) {
    next(error)
  }
}

export async function getFavorites(req, res, next) {
  try {
    const userId = req.user.userId

    const favorites = await getFavoritesService(userId)

    res.status(200).json({
      success: true,
      message: 'Favorites retrieved successfully.',
      data: { favorites },
    })
  } catch (error) {
    next(error)
  }
}

export async function isFavorited(req, res, next) {
  try {
    const userId = req.user.userId
    const { productId } = req.params

    const favorited = await isFavoritedService(userId, productId)

    res.status(200).json({
      success: true,
      message: 'Favorite status retrieved.',
      data: { favorited },
    })
  } catch (error) {
    next(error)
  }
}
