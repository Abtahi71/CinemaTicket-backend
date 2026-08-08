import express from 'express'
import { catchAsync } from '../../shared/cathAsync'
import { createPaymentHandler, refundPaymentHandler, paymentWebhookHandler } from './payment.controller'

const router = express.Router()

router.post('/charge', catchAsync(createPaymentHandler))
router.post('/refund', catchAsync(refundPaymentHandler))
router.post('/webhooks/payment', paymentWebhookHandler)

export default router
