const express = require("express");
const router = express.Router();

const classController = require("../controller/classController");


/**
 * @swagger
 * tags:
 *   name: Class
 *   description: Class management APIs
 */


/**
 * @swagger
 * /class/create:
 *   post:
 *     summary: Create a new class
 *     tags: [Class]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - class_name
 *               - section
 *             properties:
 *               class_name:
 *                 type: string
 *                 example: Grade 10
 *               section:
 *                 type: string
 *                 example: A
 *     responses:
 *       201:
 *         description: Class Created Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Class Created Successfully
 *                 data:
 *                   type: object
 *                   example:
 *                     id: 1
 *                     class_name: Grade 10
 *                     section: A
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", classController.createClass);



/**
 * @swagger
 * /class/all:
 *   get:
 *     summary: Get all classes
 *     tags: [Class]
 *     responses:
 *       200:
 *         description: Classes fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Classes fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       class_name:
 *                         type: string
 *                         example: Grade 10
 *                       section:
 *                         type: string
 *                         example: A
 *       500:
 *         description: Internal Server Error
 */
router.get("/all", classController.getClasses);



router.put(
    "/update/:id",
    classController.updateClass
);


router.delete(
    "/delete/:id",
    classController.deleteClass
);

module.exports = router;