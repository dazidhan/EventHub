import { Router } from "express";
import { processPayment } from "./payment.controller";
import { protect } from "../../middlewares/auth";

const router = Router()

router.post(`/process`, protect, processPayment)

export default router