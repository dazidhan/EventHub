import Ticket from "./ticket.model";
import Event from "../event/event.model";
import { ApiError } from "../../utils/errors";

export const buyTicket = async (eventId: string, userId: string, quantity: number) => {
    const event = await Event.findById(eventId)
    if (!event) {
        throw new ApiError(404, "Event tidak ditemukan");
    }

    const calculatedTotal = event.price * quantity

    const ticket = await Ticket.create({
        event: eventId,
        user: userId,
        quantity,
        totalPrice: calculatedTotal,
        status: `pending`
    })

    return ticket
}

export const getMyTickets = async (userId: string) => {
    // Mengambil daftar tiket milik user yang sedang login, dan memunculkan detail event-nya
    const tickets = await Ticket.find({ user: userId }).populate('event', 'title date location price');
    return tickets;
};