
const { verifyToken, checkRole } = require("../middlewares/authMiddleware");
const express = require("express");
const router = express.Router();
const resultController = require("../controller/resultController");

/**
 * @swagger
 * tags:
 *   name: Result
 *   description: Result management APIs
 */

/**
 * @swagger
 * /result/create:
 *   post:
 *     summary: Create a new result
 *     tags: [Result]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - exam_id
 *               - marks_obtained
 *             properties:
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               exam_id:
 *                 type: integer
 *                 example: 2
 *               marks_obtained:
 *                 type: number
 *                 format: float
 *                 example: 87.5
 *               remarks:
 *                 type: string
 *                 example: Excellent performance
 *     responses:
 *       201:
 *         description: Result Created Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", resultController.createResult);

/**
 * @swagger
 * /result/all:
 *   get:
 *     summary: Get all results
 *     tags: [Result]
 *     responses:
 *       200:
 *         description: Results fetched successfully with Student and Exam details
 *       500:
 *         description: Internal Server Error
 */
router.get("/all", resultController.getResults);

router.get(
    "/teacher",
    verifyToken,
    checkRole("teacher"),
    resultController.getTeacherResults
);
/**
 * @swagger
 * /result/update/{id}:
 *   put:
 *     summary: Update a result
 *     tags: [Result]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               exam_id:
 *                 type: integer
 *                 example: 2
 *               marks_obtained:
 *                 type: number
 *                 format: float
 *                 example: 90
 *               remarks:
 *                 type: string
 *                 example: Improved performance
 *     responses:
 *       200:
 *         description: Result Updated Successfully
 *       404:
 *         description: Result not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/update/:id", resultController.updateResult);

/**
 * @swagger
 * /result/delete/{id}:
 *   delete:
 *     summary: Delete a result
 *     tags: [Result]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Result Deleted Successfully
 *       404:
 *         description: Result not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/delete/:id", resultController.deleteResult);

module.exports = router;