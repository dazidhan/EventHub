import Payment from "./payment.model";
import Ticket from "../ticket/ticket.model";
import { ApiError } from "../../utils/errors";

export const processPayment = async (ticketId: string, userId: string, paymentMethod: string) => {
    const ticket = await Ticket.findById(ticketId)    

    if (!ticket) {
        throw new ApiError(404, "Ticket tidak ditemukan");
    }

    if (ticket.user.toString() !== userId) {
        throw new ApiError(403, "Anda tidak berhak membayar tiket ini");
    }

    if (ticket.status === `confirmed`) {
        throw new ApiError(400, "Ticket ini sudah lunas dibayar");
    }

    const payment = await Payment.create({
        ticket: ticketId,
        user: userId,
        amount: ticket.totalPrice,
        paymentMethod,
        status: `success`
    })

    ticket.status = `confirmed`

    await ticket.save()

    return payment
}