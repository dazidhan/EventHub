export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    // Mengambil stack trace agar mudah saat debugging di terminal
    Error.captureStackTrace(this, this.constructor);
  }
}