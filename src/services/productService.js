import api from './api.js'

function mapProduct(backend) {
  return {
    id: backend.id,
    name: backend.title,
    subtitle: backend.category?.name || '',
    category: backend.category?.slug || backend.categoryId,
    price: Number(backend.price),
    originalPrice: Number(backend.price),
    condition: backend.condition,
    seller: backend.seller?.name || 'Student seller',
    campus: backend.seller?.department || 'Campus',
    posted: backend.createdAt
      ? new Date(backend.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        })
      : '',
    image: backend.image || '/images/placeholder.svg',
    description: backend.description,
    sellerId: backend.sellerId,
    categoryId: backend.categoryId,
    status: backend.status,
    createdAt: backend.createdAt,
    updatedAt: backend.updatedAt,
    sellerDetail: backend.seller,
    categoryDetail: backend.category,
  }
}

export const productService = {
  async getProducts({ search, category, condition, sort, page, limit } = {}) {
    const params = {}
    if (search) params.search = search
    if (category) params.category = category
    if (condition) params.condition = condition
    if (sort) params.sort = sort
    if (page) params.page = page
    if (limit) params.limit = limit

    const { data } = await api.get('/products', { params })
    return {
      products: (data.products || []).map(mapProduct),
      pagination: data.pagination,
    }
  },

  async getProductById(id) {
    const { data } = await api.get(`/products/${id}`)
    return mapProduct(data.product)
  },

  async createProduct({ title, description, price, condition, image, categoryId }) {
    const { data } = await api.post('/products', {
      title,
      description,
      price,
      condition,
      image,
      categoryId,
    })
    return mapProduct(data.product)
  },

  async updateProduct(id, updates, userId) {
    const { data } = await api.put(`/products/${id}`, updates)
    return mapProduct(data.product)
  },

  async deleteProduct(id, userId) {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },

  async markProductSold(id, userId) {
    const { data } = await api.patch(`/products/${id}/sold`)
    return mapProduct(data.product)
  },
}
