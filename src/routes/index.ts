import { Router } from 'express';
import authRoutes from '../modules/auth/auth.route';
import eventRoutes from '../modules/event/event.route'; // <-- IMPORT INI
import ticketRoutes from '../modules/ticket/ticket.route'; // <-- IMPORT INI
import paymentRoutes from "../modules/payment/payment.route";
import analyticsRoutes from '../modules/analytics/analytics.route'


const router = Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/events', // <-- TAMBAHKAN INI
    route: eventRoutes,
  },
  {
    path: '/tickets', // <-- TAMBAHKAN INI
    route: ticketRoutes,
  },
  {
    path: `/payments`,
    route: paymentRoutes
  },
  { 
    path: '/analytics', 
    route: analyticsRoutes 
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;