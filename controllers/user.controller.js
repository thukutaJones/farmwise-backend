const User = require("../models/user.model");
const Institution = require("../models/institution.model");
const Program = require("../models/program.model");
const { generatePassword } = require("../utils/generatePassword");
const {
  sendWelcomeEmail,
  sendRoleChangeEmail,
} = require("../services/email.service");

exports.getUserData = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id)
      .populate("program", "name")
      .populate("institution");
    res.status(200).json({ status: "success", user });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate("program institution");
    res.status(200).json({ status: "success", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

exports.addUser = async (req, res) => {
  console.log(req.body);
  try {
    const {
      fullName,
      email,
      role,
      programLevel,
      programLevelCodes,
      institution,
      program,
    } = req.body;
    if (
      !fullName ||
      !email ||
      !programLevel ||
      !programLevelCodes ||
      !institution ||
      !program
    ) {
      return res.status(400).json({ error: "Please fill in all fields" });
    }
    const institutionExists = await Institution.findById(institution);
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
    const password = generatePassword();

    await User.create({
      fullName,
      email,
      role,
      password,
      programLevel,
      programLevelCodes,
      institution,
      program,
    });

    await sendWelcomeEmail(email, fullName, role, password);

    res
      .status(201)
      .json({ status: "success", message: `${role} added successfully!!` });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

// Soft deleting
exports.changeStatus = async (req, res) => {
  try {
    const { id, status } = req.body;

    console.log(req.body);

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { status },
      { $new: true }
    );
    if (!updatedUser) {
      return res
        .status(404)
        .json({ status: "failed", message: "User not found" });
    }

    res.status(200).json({
      status: "success",
      message: "User status changed succussfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updateFields = req.body;

    // Fetch current user to compare roles later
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
    }).populate("program institution");

    // If role changed, send notification email
    if (updateFields.role && updateFields.role !== previousRole) {
      const changeType = isUpgrade(previousRole, updateFields.role)
        ? "upgrade"
        : "downgrade";

      // Send email (no password here—just notify about the change)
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

// Simple hierarchy for determining upgrade/downgrade
const ROLE_ORDER = ["student", "classrep", "admin"];
function isUpgrade(oldRole, newRole) {
  return ROLE_ORDER.indexOf(newRole) > ROLE_ORDER.indexOf(oldRole);
}
