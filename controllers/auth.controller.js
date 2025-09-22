const User = require("../models/user.model");
const Institution = require("../models/institution.model");
const { sendResetPasswordEmail } = require("../services/email.service");
const crypto = require("crypto");
const Program = require("../models/program.model");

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
  if (!email) {
    return res.status(400).json({ error: "Please provide your email address" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "No user found with that email" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    user.resetPasswordExpire = Date.now() + 60 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    // Send email
    const resetUrl = `${process.env.FRONTEND_URL}/forget-password/${resetToken}`;
    await sendResetPasswordEmail(user.email, resetUrl);

    return res.status(200).json({ message: "Password reset email sent" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  console.log(`Token: ${token}, password: ${password}`);
  if (!password) {
    return res.status(400).json({ error: "Please provide a new password" });
  }
  try {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    if (!user) {
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    return res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Log out user (push token removal)
exports.logout = async (req, res) => {
  try {
    const { userId, pushNotificationToken } = req.body;
    if (!userId || !pushNotificationToken) {
      return res.status(400).json({ status: "failed", error: "User ID and token are required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ status: "failed", error: "User not found" });
    }

    // Remove the token
    await User.updateOne(
      { _id: userId },
      { $pull: { pushNotificationTokens: { token: pushNotificationToken } } }
    );

    return res.status(200).json({ status: "success", message: "User logged out successfully" });
  } catch (error) {
    return res.status(500).json({ status: "failed", error: error.message });
  }
};

