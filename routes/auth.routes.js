const {
  signIn,
  signUp,
  forgotPassword,
  resetPassword,
  logout,
  verifyOtp
} = require("../controllers/auth.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/sign-up", signUp);
router.post("/sign-in", signIn);
router.post("/forget-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password/:token", resetPassword);
router.post("/sign-out", authorize(["classRep", "student", "admin"]), logout);

module.exports = router;
