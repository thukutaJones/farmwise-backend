const User = require("../models/user.model");
const Institution = require("../models/institution.model");
const { sendOtpEmail } = require("../services/email.service");
const crypto = require("crypto");
const Program = require("../models/program.model");
const Otp = require("../models/otp.model");

// register for user roles only
exports.signUp = async (req, res) => {
  const {
    fullName,
    email,
    role,
    password,
    programLevel,
    programLevelCodes,
    institution,
    program,
  } = req.body;
  if (
    !fullName ||
    !email ||
    !password ||
    !programLevel ||
    !programLevelCodes?.length ||
    !institution ||
    !program
  ) {
    return res
      .status(400)
      .json({ error: "Please fill in all required fields" });
  }
  if (role !== "student") {
    return res.status(400).json({
      status: "failed",
      error: "Only students are allowed through this route",
    });
  }
  try {
    const existingEmail = await User.findOne({ email: email });

    if (existingEmail) {
      return res.status(400).json({
        status: "failed",
        error: "User with that email already exists",
      });
    }

    const institutionExists = await Institution.findById(institution);
    console.log(institutionExists);
    if (!institutionExists) {
      return res
        .status(404)
        .json({ status: "failed", error: "Institution not found" });
    }

    const programExists = await Program.findById(program);
    if (!programExists) {
      return res
        .status(404)
        .json({ status: "failed", error: "program not found" });
    }

    const user = await User.create({
      fullName,
      email,
      role,
      password,
      programLevel,
      programLevelCodes,
      institution,
      program,
    });

    const newUser = await User.findById(user?._id)
      .populate("program")
      .populate("institution");

    const token = user.generateToken(
      institutionExists.code,
      newUser?.program?.name
    );
    return res
      .status(201)
      .json({ message: "User created successfully", token, user: newUser });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "failed", error: error.message });
  }
};

// sign-in for all users
exports.signIn = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Please fill in all fields" });
  }
  try {
    const user = await User.findOne({ email })
      .select("+password")
      .populate("program")
      .populate("institution");
    console.log(user);

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    if (user?.status !== "active") {
      return res.status(401).json({
        status: "failed",
        error:
          "Please contact your admin for assistance. Your account is deactivated",
      });
    }

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const institutionData = await Institution.findById(user?.institution);

    const token = user.generateToken(institutionData.code, user?.program?.name);

    return res
      .status(200)
      .json({ message: "User logged in successfully", token, user });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Request password reset
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ error: "No user with that email" });

    const otp = ("" + Math.floor(100000 + Math.random() * 900000)).padStart(
      6,
      "0"
    );
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await Otp.findOneAndUpdate(
      { email },
      { otp: hashedOtp, expireAt: Date.now() + 10 * 60 * 1000 },
      { upsert: true, new: true }
    );

    await sendOtpEmail(user.email, otp);
    res.status(200).json({ message: "OTP sent to your email" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ error: "Email and OTP are required" });

  try {
    const record = await Otp.findOne({ email });
    if (!record)
      return res.status(400).json({ error: "OTP not found or expired" });

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");
    if (record.otp !== hashedOtp || record.expireAt < Date.now())
      return res.status(400).json({ error: "Invalid or expired OTP" });

    // create a short-lived reset token (e.g., 15 min)
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // save on user document
    const user = await User.findOneAndUpdate(
      { email },
      {
        resetPasswordToken: hashedToken,
        resetPasswordExpire: Date.now() + 15 * 60 * 1000,
      },
      { new: true }
    );

    // remove OTP after use
    await Otp.deleteOne({ email });

    res.status(200).json({ message: "OTP verified", token: resetToken });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  if (!token || !password)
    return res
      .status(400)
      .json({ error: "Token and new password are required" });

  try {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    if (!user)
      return res.status(400).json({ error: "Invalid or expired token" });

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res
      .status(200)
      .json({ status: "success", message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Log out user (push token removal)
exports.logout = async (req, res) => {
  try {
    const { userId, pushNotificationToken } = req.body;
    if (!userId || !pushNotificationToken) {
      return res
        .status(400)
        .json({ status: "failed", error: "User ID and token are required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ status: "failed", error: "User not found" });
    }

    // Remove the token
    await User.updateOne(
      { _id: userId },
      { $pull: { pushNotificationTokens: { token: pushNotificationToken } } }
    );

    return res
      .status(200)
      .json({ status: "success", message: "User logged out successfully" });
  } catch (error) {
    return res.status(500).json({ status: "failed", error: error.message });
  }
};
