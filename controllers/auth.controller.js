const User = require("../models/user.model");

// register for user roles only
exports.signUp = async (req, res) => {
  const {
    fullName,
    email,
    role,
    password,
    phoneNumber,
    sex,
    district,
    preferredLanguage,
  } = req.body;
  if (!fullName || !email || !password || !phoneNumber || !sex || !district) {
    return res
      .status(400)
      .json({ error: "Please fill in all required fields" });
  }
  if (role !== "user") {
    return res.status(400).json({
      status: "failed",
      error: "Only normal users are allowed through this route",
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

    const user = await User.create({
      fullName,
      email,
      password,
      phoneNumber,
      role,
      sex,
      district,
      preferredLanguage,
    });
    const token = user.generateToken();
    return res
      .status(201)
      .json({ message: "User created successfully", token });
  } catch (error) {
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
    const user = await User.findOne({ email }).select("+password");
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

    const token = user.generateToken();

    return res
      .status(200)
      .json({ message: "User logged in successfully", token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
