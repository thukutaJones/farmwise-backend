/**
 * @swagger
 * tags:
 *   name: Case
 *   description: Case management and notes
 */

/**
 * @swagger
 * /api/v1/case/assign/{caseId}/{stakeholderId}:
 *   post:
 *     summary: Assign a case to a stakeholder
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *       - in: path
 *         name: stakeholderId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the stakeholder
 *     responses:
 *       200:
 *         description: Case assigned successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/:
 *   get:
 *     summary: Get all cases
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of cases
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/stakeholder/{stakeholderId}:
 *   get:
 *     summary: Get cases assigned to a stakeholder
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: stakeholderId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the stakeholder
 *     responses:
 *       200:
 *         description: List of stakeholder's cases
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/user/{userType}/{id}:
 *   get:
 *     summary: Get cases for a user by type and ID
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userType
 *         required: true
 *         schema:
 *           type: string
 *         description: The type of user
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
 *     responses:
 *       200:
 *         description: List of user's cases
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/notes/{caseId}:
 *   post:
 *     summary: Add a note to a case
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *                 description: The note text
 *     responses:
 *       201:
 *         description: Note added successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/notes/{caseId}/{noteId}:
 *   put:
 *     summary: Edit a case note
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *       - in: path
 *         name: noteId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *                 description: The updated note text
 *     responses:
 *       200:
 *         description: Note updated successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/notes/{noteId}:
 *   delete:
 *     summary: Delete a case note
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: noteId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/resolve-request/{caseId}:
 *   post:
 *     summary: Request to mark a case as resolved
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *     responses:
 *       200:
 *         description: Resolve request submitted
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/case/resolve-request/status/{caseId}/{status}:
 *   post:
 *     summary: Approve or decline a resolve request for a case
 *     tags: [Case]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [approved, declined]
 *         description: The status to set
 *     responses:
 *       200:
 *         description: Resolve request status updated
 *       401:
 *         description: Unauthorized
 */

const express = require("express");
const {
  assignToStakeholder,
  getCases,
  getStakeholderCases,
  addCaseNote,
  editCaseNote,
  deleteCaseNote,
  requestMarkResolved,
  approveDeclineResolveRequest,
} = require("../controllers/case.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();


router.post(
  "/assign/:caseId/:stakeholderId",
  authorize(["superAdmin", "admin"]),
  assignToStakeholder
);

router.get("/", authorize(["superAdmin", "admin"]), getCases);
router.get(
  "/stakeholder/:stakeholderId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  getStakeholderCases
);

router.get(
  "/user/:userType/:id",
  authorize(["superAdmin", "admin", "user"]),
  getStakeholderCases
);

router.post(
  "/notes/:caseId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  addCaseNote
);

router.put(
  "/notes/:caseId/:noteId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  editCaseNote
);

router.delete(
  "/notes/:noteId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  deleteCaseNote
);

router.post(
  "/resolve-request/:caseId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  requestMarkResolved
);

router.post(
  "/resolve-request/status/:caseId/:status",
  authorize(["superAdmin", "admin", "stakeholder"]),
  approveDeclineResolveRequest
);

module.exports = router;
