"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrganizerDashboardStats = void 0;
const event_model_1 = __importDefault(require("../event/event.model"));
const ticket_model_1 = __importDefault(require("../ticket/ticket.model"));
const getOrganizerDashboardStats = async (organizerId) => {
    // 1. Hitung total event yang pernah dibuat oleh organizer ini
    const totalEvents = await event_model_1.default.countDocuments({ organizer: organizerId });
    // 2. Ambil semua ID event milik organizer ini
    const events = await event_model_1.default.find({ organizer: organizerId }).select('_id');
    const eventIds = events.map(event => event._id);
    // 3. MONGODB AGGREGATION PIPELINE (Sihir Senior Engineer)
    // Kita menyuruh database menghitung total tiket dan total pendapatan sekaligus!
    const ticketStats = await ticket_model_1.default.aggregate([
        // Tahap 1: Saring hanya tiket yang memuat ID event milik organizer ini, 
        // DAN status pembayarannya sudah 'confirmed'
        {
            $match: {
                event: { $in: eventIds },
                status: 'confirmed'
            }
        },
        // Tahap 2: Kelompokkan semuanya menjadi satu, lalu jumlahkan quantity dan totalPrice
        {
            $group: {
                _id: null,
                totalTicketsSold: { $sum: '$quantity' },
                totalRevenue: { $sum: '$totalPrice' }
            }
        }
    ]);
    // Jika belum ada tiket yang terjual, array ticketStats akan kosong, jadi kita beri nilai default 0
    const stats = ticketStats.length > 0 ? ticketStats[0] : { totalTicketsSold: 0, totalRevenue: 0 };
    return {
        totalEvents,
        totalTicketsSold: stats.totalTicketsSold,
        totalRevenue: stats.totalRevenue
    };
};
exports.getOrganizerDashboardStats = getOrganizerDashboardStats;
