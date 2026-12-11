import { Router } from 'express'
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
} from '../controllers/inquiries.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = Router()

router.post('/inquiries', authenticate, createInquiry)
router.get('/inquiries', authenticate, getInquiries)
router.patch('/inquiries/:inquiryId/status', authenticate, updateInquiryStatus)

export default router
