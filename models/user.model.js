const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const UserSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "Username is required"],
      unique: [true, "User name already exitsts"],
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: false,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, "Invalid email format"],
    },
    sex: {
      type: String,
      enum: ["male", "female"],
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    district: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
      required: [true, "Please provide a password"],
    },
    role: {
      type: String,
      enum: ["admin", "farmer", "instructor"],
      default: "user",
    },
    profilePhoto: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["active", "terminated", "inactive"],
      default: "active",
    },
    pushNotificationTokens: [
      { token: String, device: String, lastActive: Date },
    ],
    resetPasswordToken: {
      type: String,
    },
    resetPasswordExpire: {
      type: Date,
    },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT, 10) || 12;
  this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
  next();
});

UserSchema.methods.matchPassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

UserSchema.methods.generateToken = function () {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET must be defined");
  }
  return jwt.sign(
    {
      id: this._id,
      role: this.role,
      email: this.email,
      name: this.fullName,
      userName: this.userName
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    }
  );
};

UserSchema.index({ email: 1 });
UserSchema.index({ role: 1, institution: 1, program: 1 });
UserSchema.index({ pushNotificationTokens: 1 });

module.exports = mongoose.model("User", UserSchema);
