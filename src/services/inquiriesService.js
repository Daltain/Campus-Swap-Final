import api from './api.js'

export const inquiriesService = {
  async createInquiry({ productId, buyerId, message }) {
    const { data } = await api.post('/inquiries', { productId, buyerId, message })
    return data.inquiry
  },

  async getInquiries(userId, role) {
    const { data } = await api.get('/inquiries')
    return data.inquiries || []
  },

  async updateInquiryStatus(inquiryId, status, userId) {
    const { data } = await api.patch(`/inquiries/${inquiryId}/status`, { status })
    return data.inquiry
  },
}
