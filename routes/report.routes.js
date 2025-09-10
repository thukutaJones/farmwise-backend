/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: API endpoints for managing reports
 */

/**
 * @swagger
 * /api/v1/report/:
 *    post:
 *      summary: Create a new report
 *      tags: [Reports]
 *      security:
 *        - bearerAuth: []
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                userType:
 *                  type: string
 *                  enum: [registered, anonymous]
 *                  description: Type of user submitting the report
 *                user:
 *                  type: string
 *                  description: User ID (required if userType is registered)
 *                anonymousId:
 *                  type: string
 *                  description: Anonymous identifier (required if userType is anonymous)
 *                reportType:
 *                  type: string
 *                  enum: [genderBasedViolence, violence, corruption, other]
 *                  description: Type of report
 *                description:
 *                  type: string
 *                  description: Description of the incident
 *                contactMode:
 *                  type: string
 *                  description: Preferred contact mode
 *                contactDetail:
 *                  type: string
 *                  description: Contact details
 *                reportingFor:
 *                  type: string
 *                  enum: [myself, someoneIKnow, child, anonymousTip]
 *                  description: Who the report is for
 *                incidentDate:
 *                  type: string
 *                  format: date-time
 *                  description: Date of the incident
 *                evidence:
 *                  type: array
 *                  items:
 *                    type: string
 *                  description: Evidence files or links
 *                location:
 *                  type: string
 *                  description: Location of the incident
 *                locationLang:
 *                  type: number
 *                  description: Longitude of the location
 *                locationLat:
 *                  type: number
 *                  description: Latitude of the location
 *      responses:
 *        201:
 *          description: Report created successfully
 *        400:
 *          description: Bad request
 *        401:
 *          description: Unauthorized
 *    get:
 *      summary: Get all reports
 *      tags: [Reports]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: List of reports
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                  $ref: '#/components/schemas/Report'
 *        401:
 *          description: Unauthorized
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Report:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         userType:
 *           type: string
 *           enum: [registered, anonymous]
 *         user:
 *           type: string
 *         anonymousId:
 *           type: string
 *         reportType:
 *           type: string
 *           enum: [genderBasedViolence, violence, corruption, other]
 *         description:
 *           type: string
 *         contactMode:
 *           type: string
 *         contactDetail:
 *           type: string
 *         reportingFor:
 *           type: string
 *           enum: [myself, someoneIKnow, child, anonymousTip]
 *         incidentDate:
 *           type: string
 *           format: date-time
 *         evidence:
 *           type: array
 *           items:
 *             type: string
 *         location:
 *           type: string
 *         locationLang:
 *           type: number
 *         locationLat:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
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
