import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// 1. Extend interface Request bawaan Express agar mengenali properti 'user'
export interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

    // 2. Fungsi Middleware 'protect'
export const protect = (req: AuthRequest, res: Response, next: NextFunction): void => {
    let token;

    // Cek apakah ada header 'Authorization' dan formatnya 'Bearer <token>'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
        // Ambil tokennya saja (Pisahkan string berdasarkan spasi dan ambil indeks ke-1)
        token = req.headers.authorization.split(' ')[1];

        // Verifikasi token dengan rahasia kita
        const secret = process.env.JWT_SECRET as string;
        const decoded = jwt.verify(token, secret) as { id: string; role: string };

        // Sisipkan data payload (id & role) ke dalam objek request
        req.user = decoded;

        // Loloskan ke controller selanjutnya
        next();
        } catch (error) {
            console.error('❌ Token verification failed:', error);
            res.status(401).json({
                success: false,
                message: 'Tidak ada otorisasi, token tidak valid atau sudah kadaluarsa.',
            });
            return;
        }
    }

    // Jika tidak ada token sama sekali di header
    if (!token) {
        res.status(401).json({
            success: false,
            message: 'Tidak ada otorisasi, token tidak ditemukan.',
        });
        return;
    }
};