const {
  chatBot,
  getUserConversation,
} = require("../controllers/chat.controller");
const express = require("express");

router = express.Router();

router.post("/", chatBot);
router.get("/:userId", getUserConversation);

module.exports = router;
