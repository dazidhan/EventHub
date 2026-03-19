import { Router } from "express";
import { registerUser, loginUser, getMe } from "./auth.controller";
import { protect } from "../../middlewares/auth";

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication API
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *             example:
 *               name: "John Doe"
 *               email: "johndoe@example.com"
 *               password: "SecurePassword123!"
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 message: "Registrasi berhasil"
 *                 data:
 *                   _id: "678ab2c3d4e5f6g7h8i9j0k1"
 *                   name: "John Doe"
 *                   email: "johndoe@example.com"
 *                   role: "user"
 *       400:
 *         description: Validation error
 */
router.post(`/register`, registerUser)

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user and return token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *             example:
 *               email: "johndoe@example.com"
 *               password: "SecurePassword123!"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 message: "Login berhasil!"
 *                 token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                 data:
 *                   _id: "678ab2c3d4e5f6g7h8i9j0k1"
 *                   name: "John Doe"
 *                   email: "johndoe@example.com"
 *                   role: "user"
 *       401:
 *         description: Invalid credentials
 */
router.post(`/login`, loginUser)

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get logged-in user details
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 data:
 *                   _id: "678ab2c3d4e5f6g7h8i9j0k1"
 *                   name: "John Doe"
 *                   email: "johndoe@example.com"
 *                   role: "user"
 *       401:
 *         description: Unauthorized
 */
router.get(`/me`, protect, getMe)

export default router