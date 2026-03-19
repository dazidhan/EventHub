import { Router } from 'express';
import { 
    createEvent, 
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
} from './event.controller';
import { protect } from '../../middlewares/auth';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event management APIs
 */

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Get all events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: List of events
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 count: 2
 *                 data:
 *                   - _id: "evt_1a2b3c"
 *                     title: "Tech Conference 2026"
 *                     description: "The biggest tech conference in SEA."
 *                     date: "2026-10-15T09:00:00.000Z"
 *                     location: "Jakarta Convention Center"
 *                   - _id: "evt_4d5e6f"
 *                     title: "Startup Founders Meetup"
 *                     description: "Networking event for startup founders."
 *                     date: "2026-11-20T18:00:00.000Z"
 *                     location: "Co-working Space, BSD"
 */
// Endpoint Public
router.get('/', getAllEvents);

/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: Get event details by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event details
 *       404:
 *         description: Event not found
 */
router.get('/:id', getEventById); // Ambil detail 1 event

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, date, location]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *             example:
 *               title: "Music Festival 2026"
 *               description: "An amazing outdoor music festival."
 *               date: "2026-12-01T15:00:00.000Z"
 *               location: "GBK Stadium"
 *     responses:
 *       201:
 *         description: Event created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 message: "Event berhasil dibuat"
 *                 data:
 *                   _id: "evt_7g8h9i"
 *                   title: "Music Festival 2026"
 *                   description: "An amazing outdoor music festival."
 *                   date: "2026-12-01T15:00:00.000Z"
 *                   location: "GBK Stadium"
 *                   organizerId: "678ab2c3..."
 *       401:
 *         description: Unauthorized
 */
// Endpoint Private (Butuh Token)
router.post('/', protect, createEvent);

/**
 * @swagger
 * /events/{id}:
 *   put:
 *     summary: Update an existing event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event updated
 *       401:
 *         description: Unauthorized
 */
router.put('/:id', protect, updateEvent);    // Update event

/**
 * @swagger
 * /events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event deleted
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', protect, deleteEvent); // Hapus event

export default router;