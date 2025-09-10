/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: API endpoints for managing reports
 */

/**
 * @swagger
 * /reports:
 *   post:
 *     summary: Create a new report
 *     tags: [Reports]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               userType:
 *                 type: string
 *                 enum: [registered, anonymous]
 *               user:
 *                 type: string
 *                 description: User ID (required if userType is registered)
 *               anonymousId:
 *                 type: string
 *                 description: Anonymous ID (required if userType is anonymous)
 *               reportType:
 *                 type: string
 *                 enum: [genderBasedViolence, violence, corruption, other]
 *               description:
 *                 type: string
 *               contactMode:
 *                 type: string
 *               contactDetail:
 *                 type: string
 *               reportingFor:
 *                 type: string
 *                 enum: [myself, someoneIKnow, child, anonymousTip]
 *               incidentDate:
 *                 type: string
 *                 format: date-time
 *               evidence:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Evidence file(s)
 *               location:
 *                 type: string
 *               locationLang:
 *                 type: number
 *               locationLat:
 *                 type: number
 *     responses:
 *       201:
 *         description: Report created successfully
 *       400:
 *         description: Bad request
 */

/**
 * @swagger
 * /reports:
 *   get:
 *     summary: Get all reports
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters: []
 *     responses:
 *       200:
 *         description: List of reports
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /reports/user/{userType}/{id}:
 *   get:
 *     summary: Get reports for a specific user
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: userType
 *         required: true
 *         schema:
 *           type: string
 *           enum: [registered, anonymous]
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID or Anonymous ID
 *     responses:
 *       200:
 *         description: List of user reports
 *       404:
 *         description: Reports not found
 */

const express = require("express");
const {
  createReport,
  getReports,
  getUserReports,
} = require("../controllers/report.controller");
const { authorize } = require("../middleware/authMiddleware");
const uploadEvidence = require("../middleware/uploadEvidence");

const router = express.Router();
router.post("/", uploadEvidence, createReport);

router.get("/", authorize(["superAdmin", "admin"]), getReports);
router.get("/user/:userType/:id", getUserReports);

module.exports = router;
