const cron = require("node-cron");
const { Expo } = require("expo-server-sdk");
const Notification = require("../models/notification.model");

const expo = new Expo();

/**
 * Send notifications that are pending
 */
const sendPendingNotifications = async () => {
  try {
    const now = new Date();

    console.log(`🔍 Checking for pending notifications at ${now.toISOString()}`);

    // Find notifications that should be sent (due & not yet sent)
    const pendingNotifications = await Notification.find({
      isSent: false,
      scheduledAt: { $lte: now }, // due time has passed
    }).populate("user", "pushNotificationTokens fullName");

    console.log(`📌 Found ${pendingNotifications.length} pending notifications`);

    if (pendingNotifications.length === 0) return;

    const messages = [];

    for (const notif of pendingNotifications) {
      const tokens = notif.user?.pushNotificationTokens || [];

      console.log(
        `Preparing to send "${notif.title}" to ${tokens.length} devices for user ${notif.user?.fullName}`
      );

      for (const token of tokens) {
        if (Expo.isExpoPushToken(token?.token)) {
          messages.push({
            to: token.token,
            sound: "default",
            title: notif.title,
            body: notif.body,
            data: { notificationId: notif._id },
          });
        } else {
          console.log(`⚠️ Invalid Expo push token: ${token}`);
        }
      }
    }

    console.log(`📤 Prepared ${messages.length} push messages`);

    // Send notifications in batches (Expo recommends batches of 100)
    const chunks = expo.chunkPushNotifications(messages);

    for (const chunk of chunks) {
      try {
        await expo.sendPushNotificationsAsync(chunk);
      } catch (err) {
        console.error("❌ Error sending push notifications chunk:", err);
      }
    }

    // Mark as sent
    const sentIds = pendingNotifications.map((n) => n._id);
    await Notification.updateMany(
      { _id: { $in: sentIds } },
      {
        $set: {
          isSent: true,
          sentAt: new Date(), // ✅ record actual send time
        },
      }
    );

    console.log(`✅ Sent ${pendingNotifications.length} notifications`);
  } catch (err) {
    console.error("❌ Notification sender error:", err);
  }
};

/**
 * Start the cron to send notifications every minute
 */
exports.startNotificationSender = () => {
  cron.schedule("* * * * *", sendPendingNotifications); // every minute
};
