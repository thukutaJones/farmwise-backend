const express = require("express");
const {
  getUserData,
  getAllUsers,
  addUser,
  changeStatus,
} = require("../controllers/user.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/user/:id",
  authorize(["superAdmin", "admin", "stakeholder", "reporter", "user"]),
  getUserData
);
router.get("/all-users", authorize(["superAdmin", "admin"]), getAllUsers);
router.post("/", authorize(["superAdmin", "admin"]), addUser);
router.post(
  "/status",
  authorize(["superAdmin", "admin", "stakeholder", "reporter", "user"]),
  changeStatus
);

module.exports = router;
