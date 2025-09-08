/**
 * @swagger
 * tags:
 *   name: Stakeholder
 *   description: API endpoints for managing stakeholders
 */

/**
 * @swagger
 * /api/v1/stakeholder:
 *   get:
 *     summary: Get all stakeholders
 *     tags: [Stakeholder]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of stakeholders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Stakeholder'
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/stakeholder/{id}:
 *   get:
 *     summary: Get stakeholder by ID
 *     tags: [Stakeholder]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Stakeholder ID
 *     responses:
 *       200:
 *         description: Stakeholder details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Stakeholder'
 *       404:
 *         description: Stakeholder not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/stakeholder/{id}:
 *   put:
 *     summary: Update stakeholder by ID
 *     tags: [Stakeholder]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Stakeholder ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive, daectivated]
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Stakeholder updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Stakeholder'
 *       404:
 *         description: Stakeholder not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/stakeholder/{id}:
 *   delete:
 *     summary: Delete stakeholder by ID
 *     tags: [Stakeholder]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Stakeholder ID
 *     responses:
 *       200:
 *         description: Stakeholder deleted successfully
 *       404:
 *         description: Stakeholder not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Stakeholder:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Stakeholder ID
 *         name:
 *           type: string
 *           description: Name of the stakeholder
 *         photo:
 *           type: string
 *           description: Photo URL of the stakeholder
 *         status:
 *           type: string
 *           enum: [active, inactive, daectivated]
 *           description: Status of the stakeholder
 *         description:
 *           type: string
 *           description: Description of the stakeholder
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 */


const express = require("express");
const {
  createStakeholder,
  getStakeholders,
  getStakeholderById,
  updateStakeholder,
  deleteStakeholder,
} = require("../controllers/stakeholder.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["superAdmin", "admin"]), createStakeholder);
router.get("/", authorize(["superAdmin", "admin"]), getStakeholders);
router.get(
  "/:id",
  authorize(["superAdmin", "admin", "stakeholder"]),
  getStakeholderById
);
router.put(
  "/:id",
  authorize(["superAdmin", "admin", "stakeholder"]),
  updateStakeholder
);
router.delete("/:id", authorize(["superAdmin"]), deleteStakeholder);

module.exports = router;
