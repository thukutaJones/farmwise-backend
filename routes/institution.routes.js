/**
 * @swagger
 * tags:
 *   name: Institutions
 *   description: API endpoints for managing institutions
 */

/**
 * @swagger
 * /api/v1/institution/:
 *   post:
 *     summary: Create a new institution
 *     tags: [Institutions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the institution
 *               code:
 *                 type: string
 *                 description: Unique code for the institution
 *               status:
 *                 type: string
 *                 enum: [open, closed]
 *                 default: open
 *                 description: Status of the institution
 *               description:
 *                 type: string
 *                 description: Description of the institution
 *     responses:
 *       201:
 *         description: Institution created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Institution'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/institution/:
 *   get:
 *     summary: Get all institutions
 *     tags: [Institutions]
 *     responses:
 *       200:
 *         description: List of institutions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Institution'
 */

/**
 * @swagger
 * /api/v1/institution/{id}:
 *   get:
 *     summary: Get institution by ID
 *     tags: [Institutions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: Institution details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Institution'
 *       404:
 *         description: Institution not found
 */

/**
 * @swagger
 * /api/v1/institution/{id}:
 *   put:
 *     summary: Update institution by ID
 *     tags: [Institutions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [open, closed]
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Institution updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Institution'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Institution not found
 */

/**
 * @swagger
 * /api/v1/institution/{id}:
 *   delete:
 *     summary: Delete institution by ID
 *     tags: [Institutions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: Institution deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Institution not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Institution:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Institution ID
 *         name:
 *           type: string
 *           description: Name of the institution
 *         code:
 *           type: string
 *           description: Unique code for the institution
 *         status:
 *           type: string
 *           enum: [open, closed]
 *           description: Status of the institution
 *         description:
 *           type: string
 *           description: Description of the institution
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 */
const {
  deleteInstitution,
  updateInstitution,
  getInstitutionById,
  getInstitutions,
  createInstitution,
} = require("../controllers/institution.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["admin"]), createInstitution);
router.get("/", getInstitutions);
router.get("/:id", getInstitutionById);
router.put("/:id", authorize(["admin"]), updateInstitution);
router.delete("/:id", authorize(["admin"]), deleteInstitution);

module.exports = router;
