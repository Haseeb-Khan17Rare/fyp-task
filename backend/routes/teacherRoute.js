const { verifyToken, checkRole } = require("../middlewares/authMiddleware");
const express = require("express");
const router = express.Router();

const teacherController = require("../controller/teacherController");


/**
 * @swagger
 * tags:
 *   name: Teacher
 *   description: Teacher management APIs
 */


/**
 * @swagger
 * /teacher/create:
 *   post:
 *     summary: Create a new teacher
 *     tags: [Teacher]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Muhammad Ali
 *               phone:
 *                 type: string
 *                 example: "03001234567"
 *               qualification:
 *                 type: string
 *                 example: BS Computer Science
 *               email:
 *                 type: string
 *                 example: ali@gmail.com
 *               salary:
 *                 type: number
 *                 example: 50000
 *               joining_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-01-01
 *     responses:
 *       201:
 *         description: Teacher created successfully
 */
router.post("/create", teacherController.createTeacher);



/**
 * @swagger
 * /teacher/all:
 *   get:
 *     summary: Get all teachers
 *     tags: [Teacher]
 *     responses:
 *       200:
 *         description: Teachers fetched successfully
 */
router.get("/all", teacherController.getTeachers);

router.get(
    "/my-courses",
    verifyToken,
    checkRole("teacher"),
    teacherController.getMyCourses
);


router.get(
    "/profile",
    verifyToken,
    checkRole("teacher"),
    teacherController.getMyProfile
);
/**
 * @swagger
 * /teacher/update/{id}:
 *   put:
 *     summary: Update teacher information
 *     tags: [Teacher]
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
 *               name:
 *                 type: string
 *                 example: Ahmed Khan
 *               phone:
 *                 type: string
 *                 example: "03123456789"
 *               qualification:
 *                 type: string
 *                 example: MSc Mathematics
 *               salary:
 *                 type: number
 *                 example: 60000
 *     responses:
 *       200:
 *         description: Teacher updated successfully
 *       404:
 *         description: Teacher not found
 */
router.put("/update/:id", teacherController.updateTeacher);



/**
 * @swagger
 * /teacher/delete/{id}:
 *   delete:
 *     summary: Delete teacher
 *     tags: [Teacher]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
 *       404:
 *         description: Teacher not found
 */
router.delete("/delete/:id", teacherController.deleteTeacher);


module.exports = router;