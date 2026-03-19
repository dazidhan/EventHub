import 'dotenv/config'; // Memuat variabel dari file .env secara otomatis
import app from './app';
import { connectDB } from "./config/database";

// Mengambil port dari environment variable, fallback ke 5000 jika tidak ada
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    // 1. Connect ke Database dulu
    await connectDB()
    
    // 2. Baru nyalakan server
    const server = app.listen(PORT, () => {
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
}

startServer()
