const mongoose = require("mongoose");

const StakeholderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Please specify the name of the stakeholder"],
      unique: [true, "Stakeholder name already exists"],
    },
    photo: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "daectivated"],
      default: "actice",
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Stakeholder", StakeholderSchema);
