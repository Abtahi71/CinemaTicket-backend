import { Request, Response } from 'express'
import { holdSeats, confirmBooking } from './booking.service'
import { sendResponse } from '../../shared/sendResponse'

export const createSeatHold = async (req: Request, res: Response) => {
  const { userId, showtimeId, seatIds } = req.body

  const result = await holdSeats({ userId, showtimeId, seatIds })

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Seats held successfully',
    data: result,
  })
}

export const confirmBookingHandler = async (req: Request, res: Response) => {
  const bookingId = req.params.bookingId as string

  const booking = await confirmBooking({ bookingId })

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Booking confirmed successfully',
    data: { booking },
  })
}
