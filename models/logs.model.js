const mongoose = require("mongoose");

const LogsSChema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ["info", "warn", "error", "debug"],
      default: "info",
      index: true,
    },
    message: {
      type: String,
      required: true,
    },
    method: {
      type: String,
    },
    url: {
      type: String,
    },
    statusCode: {
      type: Number,
      min: 100,
      max: 599,
    },
    ip: {
      type: String,
    },
    endpoint: {
      type: String,
    },
    meta: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    collection: "logs",
    versionKey: false,
    timestamps: true,
  }
);

LogsSChema.index({ timestamp: -1 });

module.exports = mongoose.model("Log", LogsSChema);
