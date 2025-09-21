const User = require("../models/user.model");

// Add push notification token
exports.registerPushToken = async (req, res) => {
  const { pushNotificationToken, userId, device } = req.body;

  if (!pushNotificationToken || !userId) {
    return res.status(400).json({ message: "Token and user ID are required" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      {
        $addToSet: {
          pushNotificationTokens: {
            token: pushNotificationToken,
            device: device || "unknown",
            lastActive: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Push token registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
