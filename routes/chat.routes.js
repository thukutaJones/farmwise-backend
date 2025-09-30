/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Endpoints for chat bot and user conversations
 */

/**
 * @swagger
 * /api/v1/chat/:
 *   post:
 *     summary: Send a message to the chat bot
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 description: The message to send to the chat bot
 *               metadata:
 *                 type: object
 *                 properties:
 *                   subTitle:
 *                     type: string
 *                   from:
 *                     type: string
 *                   description:
 *                     type: string
 *     responses:
 *       200:
 *         description: Chat bot response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Chat'
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Bad request
 */

/**
 * @swagger
 * /api/v1/chat/{userId}:
 *   get:
 *     summary: Get conversation history for a user
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The user's ID
 *     responses:
 *       200:
 *         description: List of chat messages for the user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Chat'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Chat:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Chat message ID
 *         user:
 *           type: string
 *           description: User ID reference
 *         message:
 *           type: string
 *           description: The chat message content
 *         sender:
 *           type: string
 *           enum: [bot, user, admin]
 *           description: Who sent the message
 *         metadata:
 *           type: object
 *           properties:
 *             subTitle:
 *               type: string
 *             from:
 *               type: string
 *             description:
 *               type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

const {
  chatBot,
  getUserConversation,
} = require("../controllers/chat.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

router = express.Router();

router.post("/", authorize(["farmer", "instructor", "admin"]), chatBot);
router.get(
  "/:userId",
  authorize(["farmer", "instructor", "admin"]),
  getUserConversation
);

module.exports = router;
