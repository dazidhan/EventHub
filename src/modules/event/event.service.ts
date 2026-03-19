import Event from "./event.model";
import { ApiError } from "../../utils/errors";

export const createEvent = async (eventData: any, organizerId: string) => {
    const event = await Event.create({
        ...eventData,
        organizer: organizerId
    })
    return event
}

// Fungsi untuk mengambil semua event
export const getAllEvents = async () => {
  // 💡 SENIOR TRICK: .populate()
  // Alih-alih hanya mengembalikan ID organizer, kita "tarik" data nama dan email dari collection User
  const events = await Event.find().populate('organizer', 'name email');
  return events;
};

export const getEventById = async (eventId: string) => {
    const event = await Event.findById(eventId).populate(`organizer`, `name email`)

    if (!event) {
        throw new ApiError(404, "Event tidak ditemukan");
    }

    return event
}

export const updateEvent = async (eventId: string, updateData: any, userId: string) => {
    const event = await Event.findById(eventId)

    if (!event) {
        throw new ApiError(404, "Event tidak ditemukan");
    }

    if (event.organizer.toString() !== userId) {
        throw new ApiError(403, "Akses ditolak! Anda tidak berhak mengubah event ini");
    }

    // Update data event
    Object.assign(event, updateData);
    await event.save();
    
    return event;
}

export const deleteEvent = async (eventId: string, userId: string) => {
    const event = await Event.findById(eventId)

    if (!event) {
        throw new ApiError(404, "Event tidak ditemukan");       
    }

    // 🛡️ KEAMANAN SENIOR: Cek kepemilikan sebelum menghapus
    if (event.organizer.toString() !== userId) {
        throw new ApiError(403, 'Akses ditolak! Anda tidak berhak menghapus event ini.');
    }

    await event.deleteOne();
    return event;
}