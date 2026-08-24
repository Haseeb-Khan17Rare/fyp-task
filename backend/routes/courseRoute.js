const express = require("express");
const router = express.Router();

const courseController = require("../controller/courseController");
const { verifyToken } = require("../middlewares/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Course
 *   description: Course management APIs
 */


/**
 * @swagger
 * /course/create:
 *   post:
 *     summary: Create a new course
 *     tags: [Course]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course_name
 *               - course_code
 *               - class_id
 *             properties:
 *               course_name:
 *                 type: string
 *                 example: Mathematics
 *               course_code:
 *                 type: string
 *                 example: MATH101
 *               department_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 1
 *               teacher_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 5
 *               class_id:
 *                 type: integer
 *                 example: 10
 *               total_marks:
 *                 type: integer
 *                 example: 100
 *               status:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Course Created Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", courseController.createCourse);



/**
 * @swagger
 * /course/all:
 *   get:
 *     summary: Get all courses
 *     tags: [Course]
 *     responses:
 *       200:
 *         description: Courses fetched successfully with Teacher and Class details
 *       500:
 *         description: Internal Server Error
 */
router.get("/all", courseController.getCourses);



/**
 * @swagger
 * /course/update/{id}:
 *   put:
 *     summary: Update course information
 *     tags: [Course]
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
 *               course_name:
 *                 type: string
 *                 example: Physics
 *               course_code:
 *                 type: string
 *                 example: PHY101
 *               department_id:
 *                 type: integer
 *                 example: 2
 *               teacher_id:
 *                 type: integer
 *                 example: 6
 *               class_id:
 *                 type: integer
 *                 example: 10
 *               total_marks:
 *                 type: integer
 *                 example: 100
 *               status:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Course Updated Successfully
 *       404:
 *         description: Course not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/update/:id", courseController.updateCourse);



/**
 * @swagger
 * /course/delete/{id}:
 *   delete:
 *     summary: Delete course
 *     tags: [Course]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Course Deleted Successfully
 *       404:
 *         description: Course not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/delete/:id", courseController.deleteCourse);



/**
 * @swagger
 * /course/student/{studentId}:
 *   get:
 *     summary: Get courses of a student
 *     tags: [Course]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student courses fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal Server Error
 */
router.get("/student/:studentId", courseController.getStudentCourses);

router.get(
    "/teacher",
    verifyToken,
    courseController.getTeacherCourses
);


module.exports = router;