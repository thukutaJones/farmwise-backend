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
