import { Response } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { ApiError } from "../../utils/errors";
import { AuthRequest } from "../../middlewares/auth";
import * as ticketService from "./ticket.service";

export const buyTicket = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    if (!userId) {
        throw new ApiError(401, "Tidak ada akses");
    }

    const { eventId, quantity } = req.body

    if (!eventId || !quantity) {
        throw new ApiError(400, "ID Event dan jumlah (quantity) wajib diisi");
    }

    const ticket = await ticketService.buyTicket(eventId as string, userId, Number(quantity))

    res.status(201).json({
        success: true,
        message: 'Tiket berhasil dipesan!',
        data: ticket,
    });
})

export const getMyTickets = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id
    if (!userId) {
        throw new ApiError(401, "Tidak ada akses");
    }

    const tickets = await ticketService.getMyTickets(userId)

    res.status(200).json({
        success: true,
        count: tickets.length,
        data: tickets,
    });
})