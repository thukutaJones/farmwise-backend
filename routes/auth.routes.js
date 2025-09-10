/**
 * @swagger
 * /api/v1/auth/sign-up:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     description: Creates a new user account with role "user".
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - sex
 *               - password
 *               - district
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *               sex:
 *                 type: string
 *                 enum: [male, female]
 *                 example: "male"
 *               phoneNumber:
 *                 type: string
 *                 example: "+123456789"
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 example: "password123"
 *               district:
 *                 type: string
 *                 example: "Lilongwe"
 *               preferredLanguage:
 *                 type: string
 *                 enum: [en, ny]
 *                 example: "en"
 *               profilePhoto:
 *                 type: string
 *                 example: ""
 *               preferredMode:
 *                 type: string
 *                 enum: [dark, light]
 *                 example: "light"
 *             description: All fields except phoneNumber, preferredLanguage, profilePhoto, and preferredMode are required.
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User registered successfully"
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input or user already exists
 *       500:
 *         description: Server error
 *
 * /api/v1/auth/sign-in:
 *   post:
 *     summary: Sign in a user
 *     tags: [Auth]
 *     description: Authenticates a user using email and password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: User signed in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: "jwt_token_here"
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid credentials
 *       500:
 *         description: Server error
 *
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "60d0fe4f5311236168a109ca"
 *         fullName:
 *           type: string
 *           example: "John Doe"
 *         email:
 *           type: string
 *           example: "john@example.com"
 *         sex:
 *           type: string
 *           enum: [male, female]
 *           example: "male"
 *         phoneNumber:
 *           type: string
 *           example: "+123456789"
 *         role:
 *           type: string
 *           enum: [superAdmin, admin, stakeholder, reporter, user]
 *           example: "user"
 *         district:
 *           type: string
 *           example: "Lilongwe"
 *         preferredLanguage:
 *           type: string
 *           enum: [en, ny]
 *           example: "en"
 *         profilePhoto:
 *           type: string
 *           example: ""
 *         preferredMode:
 *           type: string
 *           enum: [dark, light]
 *           example: "light"
 *         status:
 *           type: string
 *           enum: [active, terminated, inactive]
 *           example: "active"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2024-06-01T12:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2024-06-01T12:00:00.000Z"
 */

const {
  signIn,
  signUp,
  forgotPassword,
  resetPassword,
} = require("../controllers/auth.controller");
const express = require("express");

const router = express.Router();

router.post("/sign-up", signUp);

router.post("/sign-in", signIn);

router.post("/forget-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;
