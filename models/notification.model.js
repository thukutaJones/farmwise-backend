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
    isSent: {
      type: Boolean,
      default: false,
    },
    sentAt: Date,
  },
  { timestamps: true }
);

NotificationSchema.index({ user: 1, isSent: 1 }); // efficient queries to get pending notifications

module.exports = mongoose.model("Notification", NotificationSchema);
