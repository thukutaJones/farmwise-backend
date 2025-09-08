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

/**
 * @swagger
 * tags:
 *   name: Cases 
 *   description: Case management endpoints
 */

/**
 * @swagger
 * /api/v1/case/assign/{caseId}/{stakeholderId}:
 *   post:
 *     summary: Assign a case to a stakeholder
 *     tags: [Cases]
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
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Case assigned successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/assign/:caseId/:stakeholderId",
  authorize(["superAdmin", "admin"]),
  assignToStakeholder
);

/**
 * @swagger
 * /api/v1/case/:
 *   get:
 *     summary: Get all cases
 *     tags: [Cases]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of cases
 *       401:
 *         description: Unauthorized
 */
router.get("/", authorize(["superAdmin", "admin"]), getCases);

/**
 * @swagger
 * /api/v1/case/stakeholder/{stakeholderId}:
 *   get:
 *     summary: Get cases for a stakeholder
 *     tags: [Cases]
 *     parameters:
 *       - in: path
 *         name: stakeholderId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the stakeholder
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of stakeholder cases
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/stakeholder/:stakeholderId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  getStakeholderCases
);

/**
 * @swagger
 * /api/v1/case/user/{userType}/{id}:
 *   get:
 *     summary: Get cases for a user by type and ID
 *     tags: [Cases]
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
 *         description: The ID of the user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user cases
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/user/:userType/:id",
  authorize(["superAdmin", "admin", "user"]),
  getStakeholderCases
);

/**
 * @swagger
 * /api/v1/case/notes/{caseId}:
 *   post:
 *     summary: Add a note to a case
 *     tags: [Cases]
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               note:
 *                 type: string
 *     responses:
 *       200:
 *         description: Note added successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/notes/:caseId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  addCaseNote
);

/**
 * @swagger
 * /api/v1/case/notes/{caseId}/{noteId}:
 *   put:
 *     summary: Edit a case note
 *     tags: [Cases]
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
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               note:
 *                 type: string
 *     responses:
 *       200:
 *         description: Note edited successfully
 *       401:
 *         description: Unauthorized
 */
router.put(
  "/notes/:caseId/:noteId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  editCaseNote
);

/**
 * @swagger
 * /api/v1/case/notes/{noteId}:
 *   delete:
 *     summary: Delete a case note
 *     tags: [Cases]
 *     parameters:
 *       - in: path
 *         name: noteId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete(
  "/notes/:noteId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  deleteCaseNote
);

/**
 * @swagger
 * /api/v1/case/resolve-request/{caseId}:
 *   post:
 *     summary: Request to mark a case as resolved
 *     tags: [Cases]
 *     parameters:
 *       - in: path
 *         name: caseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the case
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resolve request submitted
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/resolve-request/:caseId",
  authorize(["superAdmin", "admin", "stakeholder"]),
  requestMarkResolved
);

/**
 * @swagger
 * /api/v1/case/resolve-request/status/{caseId}/{status}:
 *   post:
 *     summary: Approve or decline a resolve request
 *     tags: [Cases]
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
 *         description: The status (approve/decline)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resolve request status updated
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/resolve-request/status/:caseId/:status",
  authorize(["superAdmin", "admin", "stakeholder"]),
  approveDeclineResolveRequest
);

module.exports = router;
