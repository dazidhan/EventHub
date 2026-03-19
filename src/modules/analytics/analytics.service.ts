import Event from '../event/event.model';
import Ticket from '../ticket/ticket.model';

export const getOrganizerDashboardStats = async (organizerId: string) => {
    // 1. Hitung total event yang pernah dibuat oleh organizer ini
    const totalEvents = await Event.countDocuments({ organizer: organizerId });

    // 2. Ambil semua ID event milik organizer ini
    const events = await Event.find({ organizer: organizerId }).select('_id');
    const eventIds = events.map(event => event._id);

    // 3. MONGODB AGGREGATION PIPELINE (Sihir Senior Engineer)
    // Kita menyuruh database menghitung total tiket dan total pendapatan sekaligus!
    const ticketStats = await Ticket.aggregate([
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