const mongoose = require("mongoose");

const ClassesSchema = new mongoose.Schema(
  {
    schedule: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Schedule",
      required: [true, "PLease specify the schedule"],
    },
    status: {
      type: String,
      enum: ["yamwa", "on"],
      default: "on",
    },
    lecture: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

ClassesSchema.index({ schedule: 1, createdAt: 1 });

module.exports = mongoose.model("Classes", ClassesSchema);
