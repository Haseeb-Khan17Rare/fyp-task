const express = require("express");
const router = express.Router();

const attendanceController = require("../controller/attendanceController");


/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance management APIs
 */


/**
 * @swagger
 * /attendance/create:
 *   post:
 *     summary: Create attendance record
 *     tags: [Attendance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - class_id
 *               - attendance_date
 *               - status
 *             properties:
 *               student_id:
 *                 type: integer
 *                 example: 1
 *               class_id:
 *                 type: integer
 *                 example: 5
 *               attendance_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-07-31
 *               status:
 *                 type: string
 *                 example: Present
 *     responses:
 *       201:
 *         description: Attendance created successfully
 *       500:
 *         description: Internal Server Error
 */
router.post(
    "/create",
    attendanceController.createattendance
);



/**
 * @swagger
 * /attendance/all:
 *   get:
 *     summary: Get all attendance records
 *     tags: [Attendance]
 *     responses:
 *       200:
 *         description: Attendance fetched successfully with Student and Class details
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
 *       500:
 *         description: Internal Server Error
 */
router.get(
    "/all",
    attendanceController.getattendances
);



/**
 * @swagger
 * /attendance/update/{id}:
 *   put:
 *     summary: Update attendance record
 *     tags: [Attendance]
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
 *               class_id:
 *                 type: integer
 *                 example: 5
 *               attendance_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-07-31
 *               status:
 *                 type: string
 *                 example: Absent
 *     responses:
 *       200:
 *         description: Attendance updated successfully
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Internal Server Error
 */
router.put(
    "/update/:id",
    attendanceController.updateAttendance
);



/**
 * @swagger
 * /attendance/delete/{id}:
 *   delete:
 *     summary: Delete attendance record
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Attendance deleted successfully
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Internal Server Error
 */
router.delete(
    "/delete/:id",
    attendanceController.deleteAttendance
);



/**
 * @swagger
 * /attendance/student/{id}:
 *   get:
 *     summary: Get attendance by student ID
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student attendance fetched successfully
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
 *       500:
 *         description: Internal Server Error
 */
router.get(
    "/student/:id",
    attendanceController.getStudentAttendance
);


module.exports = router;