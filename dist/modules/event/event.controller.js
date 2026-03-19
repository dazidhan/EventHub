"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.getEventById = exports.getAllEvents = exports.createEvent = void 0;
const async_handler_1 = require("../../utils/async-handler");
const errors_1 = require("../../utils/errors");
const eventService = __importStar(require("./event.service"));
exports.createEvent = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const organizerId = req.user?.id;
    // Pastikan ada user ID dari token (meskipun sudah dijaga middleware, ini lapis keamanan ganda)
    if (!organizerId)
        throw new errors_1.ApiError(401, 'Tidak ada akses.');
    const event = await eventService.createEvent(req.body, organizerId);
    res.status(201).json({
        success: true,
        message: `Event berhasil dibuat`,
        data: event
    });
});
exports.getAllEvents = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const events = await eventService.getAllEvents();
    res.status(200).json({
        success: true,
        count: events.length,
        data: events
    });
});
exports.getEventById = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const event = await eventService.getEventById(req.params.id);
    res.status(200).json({
        success: true,
        data: event,
    });
});
exports.updateEvent = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId)
        throw new errors_1.ApiError(401, 'Tidak ada akses.');
    const event = await eventService.updateEvent(req.params.id, req.body, userId);
    res.status(200).json({
        success: true,
        message: 'Event berhasil diperbarui!',
        data: event,
    });
});
exports.deleteEvent = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId)
        throw new errors_1.ApiError(401, 'Tidak ada akses.');
    await eventService.deleteEvent(req.params.id, userId);
    res.status(200).json({
        success: true,
        message: 'Event berhasil dihapus!',
    });
});
