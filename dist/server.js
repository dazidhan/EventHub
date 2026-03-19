"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config"); // Memuat variabel dari file .env secara otomatis
const app_1 = __importDefault(require("./app"));
const database_1 = require("./config/database");
// Mengambil port dari environment variable, fallback ke 5000 jika tidak ada
const PORT = process.env.PORT || 5000;
const startServer = async () => {
    // 1. Connect ke Database dulu
    await (0, database_1.connectDB)();
    // 2. Baru nyalakan server
    const server = app_1.default.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log(`Health check: http://localhost:${PORT}/health`);
    });
    // Graceful Shutdown (Praktik Senior Engineer)
    // Menangani jika server dimatikan paksa (misal oleh Docker atau Ctrl+C)
    process.on('SIGTERM', () => {
        console.log('SIGTERM signal received: closing HTTP server');
        server.close(() => {
            console.log('HTTP server closed');
        });
    });
};
startServer();
