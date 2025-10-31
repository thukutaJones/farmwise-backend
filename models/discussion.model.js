const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const replySchema = new Schema(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      trim: true,
      minlength: 1,
    },
    image: {
      type: String,
      default: null,
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

const discussionSchema = new Schema(
  {
    message: {
      type: String,
      trim: true,
      minlength: 3,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    replies: {
      type: [replySchema],
      default: [],
    },
    image: {
      type: String,
      default: null,
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    shareCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Indexes for sorting/filtering
discussionSchema.index({ author: 1, createdAt: -1 });

module.exports = model("Discussion", discussionSchema);
