import { Response } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { ApiError } from '../../utils/errors';
import { AuthRequest } from '../../middlewares/auth';
import * as analyticsService from './analytics.service';

export const getDashboardStats = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id;
    if (!userId) throw new ApiError(401, 'Tidak ada akses.');

    const stats = await analyticsService.getOrganizerDashboardStats(userId);

    res.status(200).json({
        success: true,
        message: 'Data statistik berhasil diambil',
        data: stats,
    });
});