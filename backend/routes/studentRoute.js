const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");
const { verifyToken } = require("../middlewares/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Student
 *   description: Student management APIs
 */


/**
 * @swagger
 * /student/create:
 *   post:
 *     summary: Create a new student
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - father_name
 *               - gender
 *               - class_id
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 example: Khan
 *               father_name:
 *                 type: string
 *                 example: Ahmed Khan
 *               gender:
 *                 type: string
 *                 enum:
 *                   - Male
 *                   - Female
 *                   - Other
 *                 example: Male
 *               phone:
 *                 type: string
 *                 example: "03001234567"
 *               email:
 *                 type: string
 *                 example: ali@gmail.com
 *               address:
 *                 type: string
 *                 example: Peshawar
 *               class_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Student created successfully
 */
router.post("/create", studentController.createStudent);



/**
 * @swagger
 * /student/all:
 *   get:
 *     summary: Get all students
 *     tags: [Student]
 *     responses:
 *       200:
 *         description: Students fetched successfully
 */
router.get("/all", studentController.getStudents);



/**
 * @swagger
 * /student/{id}:
 *   get:
 *     summary: Get student by ID
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student fetched successfully
 *       404:
 *         description: Student not found
 */

router.get(
    "/teacher",
    verifyToken,
    studentController.getTeacherStudents
);
router.get("/:id", studentController.getStudentById);



/**
 * @swagger
 * /student/update/{id}:
 *   put:
 *     summary: Update student information
 *     tags: [Student]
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
 *               first_name:
 *                 type: string
 *                 example: Ahmed
 *               last_name:
 *                 type: string
 *                 example: Ali
 *               phone:
 *                 type: string
 *                 example: "03123456789"
 *               address:
 *                 type: string
 *                 example: Islamabad
 *     responses:
 *       200:
 *         description: Student updated successfully
 */
router.put("/update/:id", studentController.updateStudent);



/**
 * @swagger
 * /student/delete/{id}:
 *   delete:
 *     summary: Delete student
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student deleted successfully
 */
router.delete("/delete/:id", studentController.deleteStudent);


module.exports = router;