const mongoose = require("mongoose");

const CaseNoteSchema = new mongoose.Schema(
  {
    case: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: function () {
        return this.userType === "registered";
      },
    },
    userType: {
      type: String,
      enum: ["registered", "anonymous"],
      required: true,
    },
    anonymousId: {
      type: String,
      required: function () {
        return this.userType === "anonymous";
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CaseNote", CaseNoteSchema);
