"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ticket_controller_1 = require("./ticket.controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
// Semua rute di bawah ini wajib pakai token
router.use(auth_1.protect);
router.post('/buy', ticket_controller_1.buyTicket);
router.get('/my-tickets', ticket_controller_1.getMyTickets);
exports.default = router;
