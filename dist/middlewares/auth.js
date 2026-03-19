"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
// 2. Fungsi Middleware 'protect'
const protect = (req, res, next) => {
    let token;
    // Cek apakah ada header 'Authorization' dan formatnya 'Bearer <token>'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Ambil tokennya saja (Pisahkan string berdasarkan spasi dan ambil indeks ke-1)
            token = req.headers.authorization.split(' ')[1];
            // Verifikasi token dengan rahasia kita
            const secret = process.env.JWT_SECRET;
            const decoded = jsonwebtoken_1.default.verify(token, secret);
            // Sisipkan data payload (id & role) ke dalam objek request
            req.user = decoded;
            // Loloskan ke controller selanjutnya
            next();
        }
        catch (error) {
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
exports.protect = protect;
