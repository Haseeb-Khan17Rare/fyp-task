const express = require("express");
const router = express.Router();

const profileController = require("../controller/profileController");


/**
 * @swagger
 * tags:
 *   name: Profile
 *   description: Profile management APIs
 */


/**
 * @swagger
 * /profile/create:
 *   post:
 *     summary: Create a new profile
 *     tags: [Profile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               bio:
 *                 type: string
 *                 example: Software Developer
 *               profile_picture:
 *                 type: string
 *                 example: profile.jpg
 *               address:
 *                 type: string
 *                 example: Peshawar
 *     responses:
 *       201:
 *         description: Profile Created Successfully
 *       400:
 *         description: Profile already exists for this user
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", profileController.createProfile);



/**
 * @swagger
 * /profile/all:
 *   get:
 *     summary: Get all profiles
 *     tags: [Profile]
 *     responses:
 *       200:
 *         description: Profiles fetched successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/all", profileController.getProfiles);



/**
 * @swagger
 * /profile/{id}:
 *   get:
 *     summary: Get profile by ID
 *     tags: [Profile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 *       404:
 *         description: Profile not found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", profileController.getProfileById);



/**
 * @swagger
 * /profile/update/{id}:
 *   put:
 *     summary: Update profile information
 *     tags: [Profile]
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
 *               bio:
 *                 type: string
 *                 example: Full Stack Developer
 *               profile_picture:
 *                 type: string
 *                 example: updated-profile.png
 *               address:
 *                 type: string
 *                 example: Islamabad
 *     responses:
 *       200:
 *         description: Profile Updated Successfully
 *       404:
 *         description: Profile not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/update/:id", profileController.updateProfile);



/**
 * @swagger
 * /profile/delete/{id}:
 *   delete:
 *     summary: Delete profile
 *     tags: [Profile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Profile Deleted Successfully
 *       404:
 *         description: Profile not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/delete/{id}", profileController.deleteProfile);


module.exports = router;