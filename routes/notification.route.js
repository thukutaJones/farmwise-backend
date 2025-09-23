/**
 * @swagger
 * /api/v1/notification/:
 *   post:
 *     summary: Register a push notification token for the authenticated user.
 *     tags:
 *       - Notification
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pushToken:
 *                 type: string
 *                 description: The push notification token to register.
 *             required:
 *               - pushToken
 *     responses:
 *       200:
 *         description: Push token registered successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Push token registered successfully.
 *       400:
 *         description: Invalid request body.
 *       401:
 *         description: Unauthorized. Authentication required.
 *       403:
 *         description: Forbidden. User does not have permission.
 */
const { registerPushToken } = require("../controllers/notification.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  authorize(["classRep", "student", "admin"]),
  registerPushToken
);

module.exports = router;
