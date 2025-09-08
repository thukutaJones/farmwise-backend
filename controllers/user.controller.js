const User = require("../models/user.model");
const { generatePassword } = require("../utils/generatePassword");
const { sendWelcomeEmail } = require("../services/email.service");

exports.getUserData = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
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
    const users = await User.find({ role: { $ne: "admin" } });
    res.status(200).json({ status: "success", users });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "failed",
      error: error?.message,
    });
  }
};

exports.addUser = async (req, res) => {
  try {
    const {
      fullName,
      email,
      role,
      phoneNumber,
      sex,
      district,
      preferredLanguage,
      stakeholder,
    } = req.body;
    if (!fullName || !email || !phoneNumber || !sex || !district) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }
    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({
        status: "failed",
        message: "User with that email already exists",
      });
    }
    if (role === "stakeholder" && !stakeholder) {
      return res.status(400).json({
        status: "failed",
        message: "Stakeholder is required for stakeholder users",
      });
    }
    const password = generatePassword();

    let payload = {
      fullName,
      email,
      password,
      phoneNumber,
      role,
      sex,
      district,
      preferredLanguage,
      password,
    };

    if (role === "stakeholder") {
      payload = { ...payload, stakeholder };
    }

    await User.create(payload);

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
