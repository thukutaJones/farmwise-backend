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

router.get("/:id", authorize(["classRep", "student", "admin"]), getUserData);
router.get("/", authorize(["admin"]), getAllUsers);
router.post("/", authorize(["admin"]), addUser);
router.post("/status", authorize(["admin"]), changeStatus);
router.put("/:id", authorize(["classRep", "student", "admin"]), updateUser);

module.exports = router;
