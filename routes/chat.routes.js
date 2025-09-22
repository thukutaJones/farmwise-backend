const {
  chatBot,
  getUserConversation,
} = require("../controllers/chat.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

router = express.Router();

router.post("/", authorize(["classRep", "student", "admin"]), chatBot);
router.get(
  "/:userId",
  authorize(["classRep", "student", "admin"]),
  getUserConversation
);

module.exports = router;
