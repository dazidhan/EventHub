import { Router } from 'express';
import { buyTicket, getMyTickets } from './ticket.controller';
import { protect } from '../../middlewares/auth';

const router = Router();

// Semua rute di bawah ini wajib pakai token
router.use(protect);

router.post('/buy', buyTicket);
router.get('/my-tickets', getMyTickets);

export default router;