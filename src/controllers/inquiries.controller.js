import {
  createInquiry as createInquiryService,
  getInquiries as getInquiriesService,
  updateInquiryStatus as updateInquiryStatusService,
} from '../services/inquiries.service.js'

export async function createInquiry(req, res, next) {
  try {
    const { productId, message } = req.body
    const buyerId = req.user.userId

    if (!productId || !message) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and message are required.',
      })
    }

    const inquiry = await createInquiryService({ productId, buyerId, message })

    res.status(201).json({
      success: true,
      message: 'Inquiry created successfully.',
      data: { inquiry },
    })
  } catch (error) {
    next(error)
  }
}

export async function getInquiries(req, res, next) {
  try {
    const userId = req.user.userId
    const role = req.user.role

    const inquiries = await getInquiriesService(userId, role)

    res.status(200).json({
      success: true,
      message: 'Inquiries retrieved successfully.',
      data: { inquiries },
    })
  } catch (error) {
    next(error)
  }
}

export async function updateInquiryStatus(req, res, next) {
  try {
    const { inquiryId } = req.params
    const { status } = req.body
    const userId = req.user.userId

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required.',
      })
    }

    const inquiry = await updateInquiryStatusService(inquiryId, status, userId)

    res.status(200).json({
      success: true,
      message: 'Inquiry status updated.',
      data: { inquiry },
    })
  } catch (error) {
    next(error)
  }
}
