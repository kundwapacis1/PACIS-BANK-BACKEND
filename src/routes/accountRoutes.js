// src/routes/accountRoutes.js

import express from "express";
import { depositMoney, withdrawMoney } from "../controllers/accountController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Account
 *   description: Bank account operations
 */

/**
 * @swagger
 * /api/account/deposit:
 *   post:
 *     summary: Deposit money into account
 *     tags: [Account]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Deposit successful
 */
router.post("/deposit", protect, depositMoney);

/**
 * @swagger
 * /api/account/withdraw:
 *   post:
 *     summary: Withdraw money from account
 *     tags: [Account]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Withdrawal successful
 */
router.post("/withdraw", protect, withdrawMoney);


export default router;
