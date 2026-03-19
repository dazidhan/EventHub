"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.getEventById = exports.getAllEvents = exports.createEvent = void 0;
const event_model_1 = __importDefault(require("./event.model"));
const errors_1 = require("../../utils/errors");
const createEvent = async (eventData, organizerId) => {
    const event = await event_model_1.default.create({
        ...eventData,
        organizer: organizerId
    });
    return event;
};
exports.createEvent = createEvent;
// Fungsi untuk mengambil semua event
const getAllEvents = async () => {
    // 💡 SENIOR TRICK: .populate()
    // Alih-alih hanya mengembalikan ID organizer, kita "tarik" data nama dan email dari collection User
    const events = await event_model_1.default.find().populate('organizer', 'name email');
    return events;
};
exports.getAllEvents = getAllEvents;
const getEventById = async (eventId) => {
    const event = await event_model_1.default.findById(eventId).populate(`organizer`, `name email`);
    if (!event) {
        throw new errors_1.ApiError(404, "Event tidak ditemukan");
    }
    return event;
};
exports.getEventById = getEventById;
const updateEvent = async (eventId, updateData, userId) => {
    const event = await event_model_1.default.findById(eventId);
    if (!event) {
        throw new errors_1.ApiError(404, "Event tidak ditemukan");
    }
    if (event.organizer.toString() !== userId) {
        throw new errors_1.ApiError(403, "Akses ditolak! Anda tidak berhak mengubah event ini");
    }
    // Update data event
    Object.assign(event, updateData);
    await event.save();
    return event;
};
exports.updateEvent = updateEvent;
const deleteEvent = async (eventId, userId) => {
    const event = await event_model_1.default.findById(eventId);
    if (!event) {
        throw new errors_1.ApiError(404, "Event tidak ditemukan");
    }
    // 🛡️ KEAMANAN SENIOR: Cek kepemilikan sebelum menghapus
    if (event.organizer.toString() !== userId) {
        throw new errors_1.ApiError(403, 'Akses ditolak! Anda tidak berhak menghapus event ini.');
    }
    await event.deleteOne();
    return event;
};
exports.deleteEvent = deleteEvent;
