const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String, // e.g., "class-starting-soon", "announcement"
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: true,
    },
    relatedSchedule: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Schedule",
    },

    // ✅ When the notification should be sent
    scheduledAt: {
      type: Date,
      required: true,
    },
    sentAt: {
      type: Date,
    },

    isSent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

NotificationSchema.index({ user: 1, isSent: 1, scheduledAt: 1 });

module.exports = mongoose.model("Notification", NotificationSchema);
