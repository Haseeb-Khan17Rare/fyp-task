const express = require("express");
const router = express.Router();

const {
    register,
    login,
    adminRegister
} = require("../controller/authController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware");


/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication and user management APIs
 */


/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register new student or teacher
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - full_name
 *               - username
 *               - email
 *               - password
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Ahmed Khan
 *               username:
 *                 type: string
 *                 example: ahmed123
 *               email:
 *                 type: string
 *                 example: ahmed@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *               role:
 *                 type: string
 *                 enum:
 *                   - student
 *                   - teacher
 *                 example: student
 *     responses:
 *       201:
 *         description: Registration successful
 */
router.post("/register", register);



/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user and get JWT token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@gmail.com
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", login);



/**
 * @swagger
 * /auth/admin/register:
 *   post:
 *     summary: Admin creates student, teacher or admin account
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Ali Khan
 *               username:
 *                 type: string
 *                 example: ali123
 *               email:
 *                 type: string
 *                 example: ali@gmail.com
 *               password:
 *                 type: string
 *                 example: password123
 *               role:
 *                 type: string
 *                 enum:
 *                   - admin
 *                   - student
 *                   - teacher
 *                 example: student
 *     responses:
 *       201:
 *         description: User created successfully
 *       401:
 *         description: Invalid token
 *       403:
 *         description: Permission denied
 */
router.post(
    "/admin/register",
    verifyToken,
    checkRole("admin"),
    adminRegister
);


module.exports = router;