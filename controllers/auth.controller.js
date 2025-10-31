const User = require("../models/user.model");
const { sendOtpEmail } = require("../services/email.service");
const crypto = require("crypto");
const Otp = require("../models/otp.model");

// ========================= VALIDATE TOKEN =========================
exports.validateToken = (req, res) => {
  const user = req.user;

  res.status(200).json({
    status: "success",
    user: {
      id: user._id,
      name: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
};

// ========================= SIGN UP =========================
exports.signUp = async (req, res) => {
  const {
    userName,
    fullName,
    email,
    password,
    role,
    sex,
    phoneNumber,
    district,
    bio,
  } = req.body;

  if (!userName || !fullName || !password) {
    return res
      .status(400)
      .json({ error: "Username, full name and password are required" });
  }

  // restrict role to farmer only (no admin or instructor self-registration)
  // if (!["farmer"].includes(role)) {
  //   return res.status(400).json({
  //     status: "failed",
  //     error: "Only farmers and instructors can register directly",
  //   });
  // }

  try {
    const existingUserName = await User.findOne({ userName });
    if (existingUserName) {
      return res
        .status(400)
        .json({ status: "failed", error: "Username already exists" });
    }

    if (email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return res
          .status(400)
          .json({ status: "failed", error: "Email already exists" });
      }
    }

    const user = await User.create({
      userName,
      fullName,
      email,
      password,
      role,
      sex,
      phoneNumber,
      district,
      bio,
    });

    const token = user.generateToken();

    const userObj = user.toObject();
    delete userObj.password;

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: userObj,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= SIGN IN =========================
exports.signIn = async (req, res) => {
  const { userName, password } = req.body;

  if (!userName || !password) {
    return res
      .status(400)
      .json({ error: "Dzina lolowera ndi mawu achinsinsi akufunika" });
  }

  try {
    const user = await User.findOne({ userName }).select("+password");
    if (!user) {
      return res
        .status(401)
        .json({ error: "Mawu achinsinsi kapena dzina lolowera si olondola" });
    }

    if (user.status !== "active") {
      return res.status(401).json({
        status: "failed",
        error: "Account inactive or terminated. Please contact admin.",
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ error: "Mawu achinsinsi kapena dzina lolowera si olondola" });
    }

    const token = user.generateToken();

    return res.status(200).json({
      message: "Logged in successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ========================= FORGOT PASSWORD =========================
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Imelo ikufunika" });

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({
        error:
          "Sitapeza wogwiritsa ntchito amene amagwiritsa ntchito imelo imeneyi",
      });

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
    res.status(200).json({ message: "Tatumiza nambala ya OTP ku imelo yanu" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========================= VERIFY OTP =========================
exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ error: "Imelo and OTP zikufunika" });

  try {
    const record = await Otp.findOne({ email });
    if (!record)
      return res
        .status(400)
        .json({ error: "OTP yanu ylakwika kapena yatha ntchito" });

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");
    if (record.otp !== hashedOtp || record.expireAt < Date.now()) {
      return res
        .status(400)
        .json({ error: "OTP yanu ylakwika kapena yatha ntchito" });
    }

    // create reset token (15 min expiry)
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    await User.findOneAndUpdate(
      { email },
      {
        resetPasswordToken: hashedToken,
        resetPasswordExpire: Date.now() + 15 * 60 * 1000,
      },
      { new: true }
    );

    await Otp.deleteOne({ email });

    res
      .status(200)
      .json({ message: "OTP yatsimikiziridwa", token: resetToken });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========================= RESET PASSWORD =========================
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  if (!token || !password) {
    return res
      .status(400)
      .json({ error: "Lowetsani token ndi mawu achinsinsi atsopano." });
  }

  try {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    if (!user)
      return res
        .status(400)
        .json({ error: "OTP yanu yolakwika kapena yatha ntchito" });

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

// ========================= LOGOUT =========================
exports.logout = async (req, res) => {
  try {
    const { userId, pushNotificationToken } = req.body;
    if (!userId || !pushNotificationToken) {
      return res.status(400).json({
        status: "failed",
        error: "Lowetsani ID ya wogwiritsa ntchito ndi token.",
      });
    }

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ status: "failed", error: "User not found" });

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
