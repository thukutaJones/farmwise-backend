const User = require("../models/user.model");

// Register or update a push-notification token
exports.registerPushToken = async (req, res) => {
  const { pushNotificationToken, userId, device } = req.body;

  if (!pushNotificationToken || !userId) {
    return res.status(400).json({ message: "Token and user ID are required" });
  }

  try {
    // 1. Try to update an existing token entry
    const updateResult = await User.updateOne(
      { _id: userId, "pushNotificationTokens.token": pushNotificationToken },
      {
        $set: {
          "pushNotificationTokens.$.device": device || "unknown",
          "pushNotificationTokens.$.lastActive": new Date(),
        },
      }
    );

    // 2. If no matching token was found, push a new entry
    if (updateResult.matchedCount === 0) {
      await User.updateOne(
        { _id: userId },
        {
          $push: {
            pushNotificationTokens: {
              token: pushNotificationToken,
              device: device || "unknown",
              lastActive: new Date(),
            },
          },
        }
      );
    }

    // 3. Return the updated user document if you need it
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Push token registered/updated successfully",
      user, // optional: send back updated user
    });
  } catch (error) {
    console.error("registerPushToken error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
