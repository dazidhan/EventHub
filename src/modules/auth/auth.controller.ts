import { Request, Response } from "express";
import { AuthRequest } from "../../middlewares/auth";
import { asyncHandler } from "../../utils/async-handler";
import { ApiError } from "../../utils/errors";
import * as authService from "./auth.service";

export const registerUser = asyncHandler(async (req: Request, res: Response)=> {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        throw new ApiError(400, `Nama, email, dan password wajib diisi`);
    }

    const user = await authService.registerUser(req.body)

    res.status(201).json({
        success: true,
        message: `Registrasi berhasil`,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    })
})

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    // 1. Validasi input
    if (!email || !password) {
        throw new ApiError(400, "Email dan password wajib diisi");
    }

    const { user, token } = await authService.loginUser({ email, password })

    res.status(200).json({
        success: true,
        message: 'Login berhasil!',
        token,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
})

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user?.id

    if (!userId) {
        throw new ApiError(404, "User tidak ditemukan");
    }

    const user = await authService.getMe(userId)

    res.status(200).json({
        success: true,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
})