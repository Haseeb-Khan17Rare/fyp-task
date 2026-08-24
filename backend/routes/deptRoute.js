const express = require("express");
const router = express.Router();

const departmentController = require("../controller/deptController");


/**
 * @swagger
 * tags:
 *   name: Department
 *   description: Department management APIs
 */


/**
 * @swagger
 * /department/create:
 *   post:
 *     summary: Create a new department
 *     tags: [Department]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - department_name
 *               - department_code
 *             properties:
 *               department_name:
 *                 type: string
 *                 example: Computer Science
 *               department_code:
 *                 type: string
 *                 example: CS
 *               hod_name:
 *                 type: string
 *                 example: Dr. Ahmed Khan
 *     responses:
 *       201:
 *         description: Department Created Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", departmentController.createDepartment);



/**
 * @swagger
 * /department/all:
 *   get:
 *     summary: Get all departments
 *     tags: [Department]
 *     responses:
 *       200:
 *         description: Departments fetched successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/all", departmentController.getDepartments);



/**
 * @swagger
 * /department/{id}:
 *   get:
 *     summary: Get department by ID
 *     tags: [Department]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Department fetched successfully
 *       404:
 *         description: Department not found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", departmentController.getDepartmentById);



/**
 * @swagger
 * /department/update/{id}:
 *   put:
 *     summary: Update department information
 *     tags: [Department]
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
 *               department_name:
 *                 type: string
 *                 example: Software Engineering
 *               department_code:
 *                 type: string
 *                 example: SE
 *               hod_name:
 *                 type: string
 *                 example: Dr. Ali Khan
 *     responses:
 *       200:
 *         description: Department Updated Successfully
 *       404:
 *         description: Department not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/update/:id", departmentController.updateDepartment);



/**
 * @swagger
 * /department/delete/{id}:
 *   delete:
 *     summary: Delete department
 *     tags: [Department]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Department Deleted Successfully
 *       404:
 *         description: Department not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/delete/{id}", departmentController.deleteDepartment);


module.exports = router;