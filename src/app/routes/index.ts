import express from "express"
import bookingRoutes from '../modules/bookings/booking.routes'

const router = express.Router()

router.use('/bookings', bookingRoutes)

export const IndexRoutes = router