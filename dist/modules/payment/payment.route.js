"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payment_controller_1 = require("./payment.controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
router.post(`/process`, auth_1.protect, payment_controller_1.processPayment);
exports.default = router;
