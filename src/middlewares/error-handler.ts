import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/errors';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
    let error = { ...err };
    error.message = err.message;

    // Log ke console khusus untuk environment development
    if (process.env.NODE_ENV === 'development') {
        console.error('❌ Error Handler Caught:', err);
    }

    // Menangani error duplikasi data dari Mongoose (contoh: email sudah terdaftar)
    if (err.code === 11000) {
        const message = 'Data sudah terdaftar (Duplikat). Gunakan data lain.';
        error = new ApiError(400, message);
    }

    // Menangani error validasi Mongoose (contoh: format email salah)
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map((val: any) => val.message).join(', ');
        error = new ApiError(400, message);
    }

    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Terjadi kesalahan pada server (Internal Server Error)',
    });
};