const cron = require("node-cron");
const { Expo } = require("expo-server-sdk");
const Notification = require("../models/notification.model");
const User = require("../models/user.model");

const expo = new Expo();

/**
 * Send notifications that are pending
 */
const sendPendingNotifications = async () => {
  try {
    const now = new Date();

    // Find notifications that should be sent
    const pendingNotifications = await Notification.find({
      isSent: false,
      sendAt: { $lte: now },
    }).populate("user", "pushNotificationToken fullName");

    if (pendingNotifications.length === 0) return;

    const messages = [];

    for (const notif of pendingNotifications) {
      const pushToken = notif.user?.pushNotificationToken;

      if (pushToken && Expo.isExpoPushToken(pushToken)) {
        messages.push({
          to: pushToken,
          sound: "default", // default sound
          title: notif.title,
          body: notif.body,
          data: { notificationId: notif._id },
        });
      }
    }

    // Send notifications in batches (Expo recommends batches of 100)
    const chunks = expo.chunkPushNotifications(messages);

    for (const chunk of chunks) {
      try {
        await expo.sendPushNotificationsAsync(chunk);
      } catch (err) {
        console.error("Error sending push notifications chunk:", err);
      }
    }

    // Mark as sent
    const sentIds = pendingNotifications.map((n) => n._id);
    await Notification.updateMany(
      { _id: { $in: sentIds } },
      { $set: { isSent: true, sentAt: new Date() } }
    );

    console.log(`Sent ${pendingNotifications.length} notifications`);
  } catch (err) {
    console.error("Notification sender error:", err);
  }
};

/**
 * Start the cron to send notifications every minute
 */
exports.startNotificationSender = () => {
  cron.schedule("* * * * *", sendPendingNotifications);
};
