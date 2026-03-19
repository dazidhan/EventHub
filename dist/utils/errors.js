"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiError = void 0;
class ApiError extends Error {
    statusCode;
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        // Mengambil stack trace agar mudah saat debugging di terminal
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.ApiError = ApiError;
