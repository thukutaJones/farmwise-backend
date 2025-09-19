const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User Id is required"],
    },
    message: {
      type: String,
      required: [true, "Please specify the message"],
    },
    sender: {
      type: String,
      required: [true, "Please specify the sender"],
      enum: ["bot", "user", "admin"],
    },
    metadata: {
      subTitle: {
        type: String,
      },
      from: {
        type: String,
      },
      description: {
        type: String,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chat", ChatSchema);
