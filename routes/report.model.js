const express = require("express");
const {
  createReport,
  getReports,
} = require("../controllers/report.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["superAdmin", "user"]), createReport);
router.get("/", authorize(["superAdmin", "user"]), getReports);

module.exports = router;
