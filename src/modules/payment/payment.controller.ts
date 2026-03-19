import { Response } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { ApiError } from "../../utils/errors";
import { AuthRequest } from "../../middlewares/auth";
import * as paymentService from "./payment.service";

export const processPayment = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    if (!userId) {
        throw new ApiError(401, "Tidak ada akses");
    }

    const { ticketId, paymentMethod } = req.body

    if (!ticketId || !paymentMethod) {
        throw new ApiError(400, "ID tiket dan metode pembayaran wajib diisi");
    }

    const payment = await paymentService.processPayment(ticketId as string, userId, paymentMethod as string)

    res.status(201).json({
        success: true,
        message: `Pembayaran berhasil tiket anda sudah aktif`,
        data: payment
    })
})