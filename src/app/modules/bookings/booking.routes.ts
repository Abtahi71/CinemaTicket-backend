import express from 'express'
import { catchAsync } from '../../shared/cathAsync'
import { createSeatHold, confirmBookingHandler } from './booking.controller'

const router = express.Router()

router.post('/hold', catchAsync(createSeatHold))
router.post('/:bookingId/confirm', catchAsync(confirmBookingHandler))

export default router
