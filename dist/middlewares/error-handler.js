"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;
    // Log ke console khusus untuk environment development
    if (process.env.NODE_ENV === 'development') {
        console.error('❌ Error Handler Caught:', err);
    }
    // Menangani error duplikasi data dari Mongoose (contoh: email sudah terdaftar)
    if (err.code === 11000) {
        const message = 'Data sudah terdaftar (Duplikat). Gunakan data lain.';
        error = new errors_1.ApiError(400, message);
    }
    // Menangani error validasi Mongoose (contoh: format email salah)
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map((val) => val.message).join(', ');
        error = new errors_1.ApiError(400, message);
    }
    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Terjadi kesalahan pada server (Internal Server Error)',
    });
};
exports.errorHandler = errorHandler;
