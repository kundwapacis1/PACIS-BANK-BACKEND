import express from "express";
import {
    getMyTransactions,
    getAllTransactions
} from "../controllers/transactionController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// user
/**
 * @swagger
 * /api/transactions/my:
 *   get:
 *     summary: Get logged-in user's transactions
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of transactions
 */
router.get("/my", protect, getMyTransactions);

//router.get("/my", protect, getMyTransactions);

// admin
/**
 * @swagger
 * /api/transactions/all:
 *   get:
 *     summary: Get all transactions (Admin only)
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all transactions
 */
router.get("/all", protect, adminOnly, getAllTransactions);

//router.get("/all", protect, adminOnly, getAllTransactions);

export default router;
