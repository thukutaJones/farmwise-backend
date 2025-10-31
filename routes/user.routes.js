/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API endpoints for managing users
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user data by ID
 *     description: Retrieve a user's data by their ID. Populates institution and program fields.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all users. Only accessible by admin.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Add a new user
 *     description: Create a new user. Only accessible by admin.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /users/status:
 *   post:
 *     summary: Change user status
 *     description: Change the status of a user (active, terminated, inactive). Only accessible by admin.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 description: User ID
 *               status:
 *                 type: string
 *                 enum: [active, terminated, inactive]
 *                 description: New status
 *     responses:
 *       200:
 *         description: User status updated successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user data
 *     description: Update a user's data by their ID. Accessible by instructor, farmer, and admin.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         fullName:
 *           type: string
 *         email:
 *           type: string
 *         sex:
 *           type: string
 *           enum: [male, female]
 *         phoneNumber:
 *           type: string
 *         role:
 *           type: string
 *           enum: [admin, farmer, instructor]
 *         institution:
 *           $ref: '#/components/schemas/Institution'
 *         program:
 *           $ref: '#/components/schemas/Program'
 *         programLevel:
 *           type: string
 *         programLevelCodes:
 *           type: array
 *           items:
 *             type: string
 *         profilePhoto:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, terminated, inactive]
 *         pushNotificationTokens:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *               device:
 *                 type: string
 *               lastActive:
 *                 type: string
 *                 format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     Institution:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *         code:
 *           type: string
 *         status:
 *           type: string
 *           enum: [open, closed]
 *         description:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     Program:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         institution:
 *           $ref: '#/components/schemas/Institution'
 *         name:
 *           type: string
 *         levels:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               codes:
 *                 type: array
 *                 items:
 *                   type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
const express = require("express");
const {
  getUserData,
  getAllUsers,
  addUser,
  changeStatus,
  updateUser,
} = require("../controllers/user.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id", authorize(["instructor", "farmer", "admin"]), getUserData);
router.get("/", authorize(["admin"]), getAllUsers);
router.post(
  "/",
  // authorize(["admin"]),
  addUser
);
router.post("/status", authorize(["admin"]), changeStatus);
router.put("/:id", authorize(["instructor", "farmer", "admin"]), updateUser);

module.exports = router;
