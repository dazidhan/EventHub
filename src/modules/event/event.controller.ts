import { Request, Response } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { ApiError } from "../../utils/errors";
import { AuthRequest } from "../../middlewares/auth";
import * as eventService from "./event.service";

export const createEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
    const organizerId = req.user?.id

    // Pastikan ada user ID dari token (meskipun sudah dijaga middleware, ini lapis keamanan ganda)
    if (!organizerId) throw new ApiError(401, 'Tidak ada akses.');

    const event = await eventService.createEvent(req.body, organizerId)

    res.status(201).json({
        success: true,
        message: `Event berhasil dibuat`,
        data: event
    })
})

export const getAllEvents = asyncHandler(async (req: Request, res: Response) => {
    const events = await eventService.getAllEvents()

    res.status(200).json({
        success: true,
        count: events.length,
        data: events
    })
})

export const getEventById = asyncHandler(async (req: Request, res: Response) => {
    const event = await eventService.getEventById(req.params.id as string);

    res.status(200).json({
        success: true,
        data: event,
    });
});

export const updateEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;
    if (!userId) throw new ApiError(401, 'Tidak ada akses.');

    const event = await eventService.updateEvent(req.params.id as string, req.body, userId);

    res.status(200).json({
        success: true,
        message: 'Event berhasil diperbarui!',
        data: event,
    });
});

export const deleteEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;
    if (!userId) throw new ApiError(401, 'Tidak ada akses.');

    await eventService.deleteEvent(req.params.id as string, userId);

    res.status(200).json({
        success: true,
        message: 'Event berhasil dihapus!',
    });
});