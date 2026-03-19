import { Request, Response, NextFunction } from 'express';

// Membungkus fungsi asynchronous agar jika terjadi error, otomatis dilempar ke error-handler Express
export const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};