const express = require("express");
const router = express.Router();
const {
  createProgram,
  getPrograms,
  getProgramById,
  updateProgram,
  deleteProgram,
  getProgramsByInstitution,
} = require("../controllers/program.controller");
const { authorize } = require("../middleware/authMiddleware");

// CRUD routes
router.post("/", authorize(["admin"]), createProgram);
router.get("/", getPrograms);
router.get("/:id", getProgramById);
router.put("/:id", authorize(["admin"]), updateProgram);
router.delete("/:id", authorize(["admin"]), deleteProgram);

// Programs by institution
router.get("/institution/:institutionId", getProgramsByInstitution);

module.exports = router;
/**
 * @swagger
 * tags:
 *   name: Program
 *   description: Program management
 */

/**
 * @swagger
 * /api/v1/program/:
 *   post:
 *     summary: Create a new program
 *     tags: [Program]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Program'
 *     responses:
 *       201:
 *         description: Program created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Program'
 *       400:
 *         description: Invalid input
 *   get:
 *     summary: Get all programs
 *     tags: [Program]
 *     responses:
 *       200:
 *         description: List of programs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Program'
 */

/**
 * @swagger
 * /api/v1/program/{id}:
 *   get:
 *     summary: Get a program by ID
 *     tags: [Program]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Program ID
 *     responses:
 *       200:
 *         description: Program details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Program'
 *       404:
 *         description: Program not found
 *   put:
 *     summary: Update a program
 *     tags: [Program]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Program ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Program'
 *     responses:
 *       200:
 *         description: Program updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Program'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Program not found
 *   delete:
 *     summary: Delete a program
 *     tags: [Program]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Program ID
 *     responses:
 *       200:
 *         description: Program deleted
 *       404:
 *         description: Program not found
 */

/**
 * @swagger
 * /api/v1/program/institution/{institutionId}:
 *   get:
 *     summary: Get programs by institution
 *     tags: [Program]
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: List of programs for the institution
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Program'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Program:
 *       type: object
 *       required:
 *         - institution
 *         - name
 *       properties:
 *         _id:
 *           type: string
 *           description: Program ID
 *         institution:
 *           type: string
 *           description: Institution ID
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