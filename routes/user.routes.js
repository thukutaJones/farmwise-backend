/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and retrieval

 * /api/v1/user/user/{id}:
 *   get:
 *     summary: Get user data by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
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

 * /api/v1/user/all-users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized

 * /api/v1/user/:
 *   post:
 *     summary: Add a new user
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
 *         description: Invalid input
 *       401:
 *         description: Unauthorized

 * /api/v1/user/status:
 *   post:
 *     summary: Change user status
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
 *               id:
 *                 type: string
 *                 description: User ID
 *               status:
 *                 type: string
 *                 enum: [active, terminated, inactive]
 *                 description: New status for the user
 *     responses:
 *       200:
 *         description: User status updated successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 

 *   /api/v1/user/stakeholders/all:
 *   get:
 *     summary: get all stakeholder users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized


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
 *           enum: [superAdmin, admin, stakeholder, reporter, user]
 *         stakeholder:
 *           type: string
 *           description: Stakeholder ID (required if role is stakeholder)
 *         district:
 *           type: string
 *         preferredLanguage:
 *           type: string
 *           enum: [en, ny]
 *         profilePhoto:
 *           type: string
 *         preferredMode:
 *           type: string
 *           enum: [dark, light]
 *         status:
 *           type: string
 *           enum: [active, terminated, inactive]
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
  getStakeholders,
  updateUser,
} = require("../controllers/user.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/user/:id",
  authorize(["superAdmin", "admin", "stakeholder", "reporter", "user"]),
  getUserData
);
router.get("/all-users", authorize(["superAdmin", "admin"]), getAllUsers);
router.post("/", authorize(["superAdmin", "admin"]), addUser);
router.post(
  "/status",
  authorize(["superAdmin", "admin", "stakeholder", "reporter", "user"]),
  changeStatus
);
router.get("/stakeholders/all", getStakeholders);
router.put("/:id", authorize(["superAdmin", "admin", "user"]), updateUser);

module.exports = router;
