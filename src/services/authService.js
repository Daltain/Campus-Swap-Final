import api from './api.js'

export const authService = {
  async register({ name, email, password, studentId, department }) {
    const { data } = await api.post('/auth/register', {
      name,
      email,
      password,
      studentId,
      department,
    })
    return data
  },

  async login({ email, password }) {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  async getCurrentUser() {
    const { data } = await api.get('/auth/me')
    return data
  },
}
