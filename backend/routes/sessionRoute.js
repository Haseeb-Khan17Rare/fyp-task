const express = require("express");
const router = express.Router();

const sessionController = require("../controller/sessionController");
/**
 * @swagger
 * tags:
 *   name: Session
 *   description: Session management APIs
 */

/**
 * @swagger
 * /session/create:
 *   post:
 *     summary: Create a new session
 *     tags: [Session]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - session_name
 *               - start_date
 *               - end_date
 *             properties:
 *               session_name:
 *                 type: string
 *                 example: 2025-2026
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: 2025-04-01
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-03-31
 *     responses:
 *       201:
 *         description: Session Created Successfully
 *       500:
 *         description: Internal Server Error
 */

router.post("/create", sessionController.createSession);


/**
 * @swagger
 * /session/all:
 *   get:
 *     summary: Get all sessions
 *     tags: [Session]
 *     responses:
 *       200:
 *         description: Sessions fetched successfully
 *       500:
 *         description: Internal Server Error
 */

router.get("/all", sessionController.getSessions);

module.exports = router;