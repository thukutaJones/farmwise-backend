const { registerPushToken } = require("../controllers/notification.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  authorize(["classRep", "student", "admin"]),
  registerPushToken
);

module.exports = router;
