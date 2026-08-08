import { Request, Response } from 'express'
import { createPayment, refundPayment, handlePaymentWebhook, sendOtp, verifyOtp } from './payment.service'
import { sendResponse } from '../../shared/sendResponse'
import AppError from '../../errorHelpers/AppError'

export const createPaymentHandler = async (req: Request, res: Response) => {
  const { bookingId, amount, currency, callbackUrl, idempotencyKey, mockMode, mockForce } = req.body

  const result = await createPayment({
    bookingId,
    amount,
    currency,
    callbackUrl,
    idempotencyKey,
    mockMode,
    mockForce,
  })

  sendResponse(res, {
    statusCode: 202,
    success: true,
    message: 'Payment initiated',
    data: result,
  })
}

export const refundPaymentHandler = async (req: Request, res: Response) => {
  const { paymentId, idempotencyKey, mockMode, mockForce } = req.body

  const result = await refundPayment({ paymentId, idempotencyKey, mockMode, mockForce })

  sendResponse(res, {
    statusCode: 202,
    success: true,
    message: 'Refund initiated',
    data: result,
  })
}

export const sendOtpHandler = async (req: Request, res: Response) => {
  const { phone, ref, callbackUrl, idempotencyKey, mockMode, mockForce } = req.body

  const result = await sendOtp({ phone, ref, callbackUrl, idempotencyKey, mockMode, mockForce })

  sendResponse(res, {
    statusCode: 202,
    success: true,
    message: 'OTP send initiated',
    data: result,
  })
}

export const verifyOtpHandler = async (req: Request, res: Response) => {
  const { ref, code } = req.body

  const result = await verifyOtp({ ref, code })

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'OTP verification result',
    data: result,
  })
}

export const paymentWebhookHandler = async (req: Request, res: Response) => {
  try {
    const rawBody = (req as any).rawBody as Buffer

    if (!rawBody || !Buffer.isBuffer(rawBody)) {
      return res.status(400).json({ success: false, message: 'Raw body is required for signature verification' })
    }

    const result = await handlePaymentWebhook(rawBody, req.headers as Record<string, string | undefined>)

    res.status(200).json({ success: true, ...result })
  } catch (error: any) {
    if (error instanceof AppError) {
      // callback endpoint must still return 2xx to avoid gateway retry loop
      res.status(200).json({ success: false, message: error.message })
      return
    }

    res.status(200).json({ success: true })
  }
}
