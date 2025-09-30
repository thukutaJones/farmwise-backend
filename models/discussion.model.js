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
      required: true,
      trim: true,
      minlength: 1,
    },
  },
  {
    timestamps: true,
  }
);

const discussionSchema = new Schema(
  {
    message: {
      type: String,
      required: true,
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
  },
  { timestamps: true }
);

discussionSchema.index({ course: 1, createdAt: -1 });
discussionSchema.index({ author: 1, createdAt: -1 });

export const Discussion = model("Discussion", discussionSchema);
