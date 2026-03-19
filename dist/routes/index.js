"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_route_1 = __importDefault(require("../modules/auth/auth.route"));
const event_route_1 = __importDefault(require("../modules/event/event.route")); // <-- IMPORT INI
const ticket_route_1 = __importDefault(require("../modules/ticket/ticket.route")); // <-- IMPORT INI
const payment_route_1 = __importDefault(require("../modules/payment/payment.route"));
const analytics_route_1 = __importDefault(require("../modules/analytics/analytics.route"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: '/auth',
        route: auth_route_1.default,
    },
    {
        path: '/events', // <-- TAMBAHKAN INI
        route: event_route_1.default,
    },
    {
        path: '/tickets', // <-- TAMBAHKAN INI
        route: ticket_route_1.default,
    },
    {
        path: `/payments`,
        route: payment_route_1.default
    },
    {
        path: '/analytics',
        route: analytics_route_1.default
    }
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
