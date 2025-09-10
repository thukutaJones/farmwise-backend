const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, "Invalid email format"],
    },
    sex: {
      type: String,
      enum: ["male", "female"],
      required: [true, "Please provide your sex"],
    },
    phoneNumber: {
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
      enum: ["superAdmin", "admin", "stakeholder", "reporter", "user"],
      default: "user",
    },
    stakeholder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stakeholder",
      required: [
        function () {
          return this?.role === "stakeholder";
        },
        "Stakeholder required for stakeholder user",
      ],
    },
    district: {
      type: String,
      required: [true, "Please provide your district"],
      trim: true,
    },
    preferredLanguage: {
      type: String,
      enum: ["en", "ny"],
      default: "en",
    },
    profilePhoto: {
      type: String,
      default: "",
    },
    preferredMode: {
      type: String,
      enum: ["dark", "light"],
      default: "light",
    },
    status: {
      type: String,
      enum: ["active", "terminated", "inactive"],
      default: "active",
    },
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
    { id: this._id, role: this.role, email: this?.email, name: this?.fullName },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    }
  );
};

module.exports = mongoose.model("User", UserSchema);
