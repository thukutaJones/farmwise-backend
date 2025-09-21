const { registerPushToken } = require("../controllers/notification.controller");
const express = require("express");

const router = express.Router();

router.post("/", registerPushToken);

module.exports = router;
