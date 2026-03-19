"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyTickets = exports.buyTicket = void 0;
const ticket_model_1 = __importDefault(require("./ticket.model"));
const event_model_1 = __importDefault(require("../event/event.model"));
const errors_1 = require("../../utils/errors");
const buyTicket = async (eventId, userId, quantity) => {
    const event = await event_model_1.default.findById(eventId);
    if (!event) {
        throw new errors_1.ApiError(404, "Event tidak ditemukan");
    }
    const calculatedTotal = event.price * quantity;
    const ticket = await ticket_model_1.default.create({
        event: eventId,
        user: userId,
        quantity,
        totalPrice: calculatedTotal,
        status: `pending`
    });
    return ticket;
};
exports.buyTicket = buyTicket;
const getMyTickets = async (userId) => {
    // Mengambil daftar tiket milik user yang sedang login, dan memunculkan detail event-nya
    const tickets = await ticket_model_1.default.find({ user: userId }).populate('event', 'title date location price');
    return tickets;
};
exports.getMyTickets = getMyTickets;
