import express from 'express'
import { catchAsync } from '../../shared/cathAsync'
import { createSeatHold, confirmBookingHandler, paymentCallbackHandler } from './booking.controller'

const router = express.Router()

router.post('/hold', catchAsync(createSeatHold))
router.post('/:bookingId/confirm', catchAsync(confirmBookingHandler))
router.post('/payment/callback', catchAsync(paymentCallbackHandler))

export default router
