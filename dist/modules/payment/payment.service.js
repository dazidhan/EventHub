"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.processPayment = void 0;
const payment_model_1 = __importDefault(require("./payment.model"));
const ticket_model_1 = __importDefault(require("../ticket/ticket.model"));
const errors_1 = require("../../utils/errors");
const processPayment = async (ticketId, userId, paymentMethod) => {
    const ticket = await ticket_model_1.default.findById(ticketId);
    if (!ticket) {
        throw new errors_1.ApiError(404, "Ticket tidak ditemukan");
    }
    if (ticket.user.toString() !== userId) {
        throw new errors_1.ApiError(403, "Anda tidak berhak membayar tiket ini");
    }
    if (ticket.status === `confirmed`) {
        throw new errors_1.ApiError(400, "Ticket ini sudah lunas dibayar");
    }
    const payment = await payment_model_1.default.create({
        ticket: ticketId,
        user: userId,
        amount: ticket.totalPrice,
        paymentMethod,
        status: `success`
    });
    ticket.status = `confirmed`;
    await ticket.save();
    return payment;
};
exports.processPayment = processPayment;
