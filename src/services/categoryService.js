import api from './api.js'

export const categoryService = {
  async getCategories() {
    const { data } = await api.get('/categories')
    return data.categories || data.data?.categories || []
  },
}
