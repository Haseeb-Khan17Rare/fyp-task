const express = require("express");
const router = express.Router();

const examController = require("../controller/examController");
const { verifyToken } = require("../middlewares/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Exam
 *   description: Exam management APIs
 */


/**
 * @swagger
 * /exam/create:
 *   post:
 *     summary: Create a new exam
 *     tags: [Exam]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - exam_name
 *               - exam_date
 *               - class_id
 *               - total_marks
 *             properties:
 *               exam_name:
 *                 type: string
 *                 example: Final Term Examination
 *               exam_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-03-15
 *               course_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 1
 *               class_id:
 *                 type: integer
 *                 example: 5
 *               total_marks:
 *                 type: integer
 *                 example: 100
 *     responses:
 *       201:
 *         description: Exam Created Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", examController.createExam);



/**
 * @swagger
 * /exam/all:
 *   get:
 *     summary: Get all exams
 *     tags: [Exam]
 *     responses:
 *       200:
 *         description: Exams fetched successfully with Course and Class details
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   exam_name:
 *                     type: string
 *                     example: Final Term Examination
 *                   exam_date:
 *                     type: string
 *                     format: date
 *                     example: 2026-03-15
 *                   total_marks:
 *                     type: integer
 *                     example: 100
 *                   Course:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       course_name:
 *                         type: string
 *                         example: Mathematics
 *                       course_code:
 *                         type: string
 *                         example: MATH101
 *                   Class:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 5
 *                       class_name:
 *                         type: string
 *                         example: Grade 10
 *                       section:
 *                         type: string
 *                         example: A
 *       500:
 *         description: Internal Server Error
 */

router.get(
    "/teacher",
    verifyToken,
    examController.getTeacherExams
);

router.get("/all", examController.getExams);


/**
 * @swagger
 * /exam/update/{id}:
 *   put:
 *     summary: Update exam information
 *     tags: [Exam]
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
 *               exam_name:
 *                 type: string
 *                 example: Mid Term Examination
 *               exam_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-10
 *               course_id:
 *                 type: integer
 *                 example: 2
 *               class_id:
 *                 type: integer
 *                 example: 5
 *               total_marks:
 *                 type: integer
 *                 example: 50
 *     responses:
 *       200:
 *         description: Exam Updated Successfully
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/update/:id", examController.updateExam);

/**
 * @swagger
 * /exam/delete/{id}:
 *   delete:
 *     summary: Delete exam
 *     tags: [Exam]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Exam Deleted Successfully
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/delete/:id", examController.deleteExam);


module.exports = router;