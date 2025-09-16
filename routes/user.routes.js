const express = require("express");
const {
  getUserData,
  getAllUsers,
  addUser,
  changeStatus,
  updateUser,
} = require("../controllers/user.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id", getUserData);
router.get("/", getAllUsers);
router.post("/", addUser);
router.post("/status", changeStatus);
router.put("/:id", updateUser);

module.exports = router;
