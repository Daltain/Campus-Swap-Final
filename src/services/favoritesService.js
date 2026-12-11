import api from './api.js'

export const favoritesService = {
  async addFavorite(userId, productId) {
    const { data } = await api.post('/favorites', { userId, productId })
    return data
  },

  async removeFavorite(userId, productId) {
    const { data } = await api.delete(`/favorites/${productId}`)
    return data
  },

  async getFavorites(userId) {
    const { data } = await api.get('/favorites')
    return data.favorites || []
  },

  async isFavorited(userId, productId) {
    const { data } = await api.get(`/favorites/${productId}/check`)
    return data.favorited === true
  },
}
