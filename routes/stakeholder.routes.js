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
