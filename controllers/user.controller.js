const User = require("../models/user.model");
const { generatePassword } = require("../utils/generatePassword");
const {
  sendWelcomeEmail,
  sendRoleChangeEmail,
} = require("../services/email.service");

// ========================= GET USER =========================
exports.getUserData = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ status: "failed", error: "User not found" });
    }
    res.status(200).json({ status: "success", user });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

// ========================= GET ALL USERS =========================
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ status: "success", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

// ========================= ADD USER =========================
exports.addUser = async (req, res) => {
  try {
    const { userName, fullName, email, role, sex, phoneNumber, district, bio } =
      req.body;

    if (!userName || !fullName || !email || !role) {
      return res.status(400).json({ error: "Please fill in all required fields" });
    }

    if (!["farmer", "instructor", "admin"].includes(role)) {
      return res.status(400).json({
        status: "failed",
        error: "Invalid role provided",
      });
    }

    const existingUserName = await User.findOne({ userName });
    if (existingUserName) {
      return res.status(400).json({
        status: "failed",
        error: "Username already exists",
      });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        status: "failed",
        error: "Email already exists",
      });
    }

    const password = generatePassword();

    await User.create({
      userName,
      fullName,
      email,
      role,
      sex,
      phoneNumber,
      district,
      bio,
      password,
    });

    await sendWelcomeEmail(email, fullName, role, password);

    res.status(201).json({
      status: "success",
      message: `${role} added successfully!!`,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

// ========================= CHANGE STATUS =========================
exports.changeStatus = async (req, res) => {
  try {
    const { id, status } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({ status: "failed", message: "User not found" });
    }

    res.status(200).json({
      status: "success",
      message: "User status changed successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

// ========================= UPDATE USER =========================
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updateFields = req.body;

    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        status: "failed",
        error: "User not found",
      });
    }

    const previousRole = existingUser.role;
    const updatedUser = await User.findByIdAndUpdate(id, updateFields, {
      new: true,
    });

    // Role change email notification
    if (updateFields.role && updateFields.role !== previousRole) {
      const changeType = isUpgrade(previousRole, updateFields.role)
        ? "upgrade"
        : "downgrade";

      await sendRoleChangeEmail({
        to: updatedUser.email,
        name: updatedUser.fullName,
        oldRole: previousRole,
        newRole: updateFields.role,
        changeType,
      });
    }

    res.status(200).json({
      status: "success",
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

// ========================= ROLE HIERARCHY =========================
const ROLE_ORDER = ["farmer", "instructor", "admin"];
function isUpgrade(oldRole, newRole) {
  return ROLE_ORDER.indexOf(newRole) > ROLE_ORDER.indexOf(oldRole);
}
