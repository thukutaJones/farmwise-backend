const mongoose = require("mongoose");

const InstitutionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please indicate the name of the institution"],
      unique: [true, "Institution already exists"],
    },
    code: {
      type: String,
      required: [true, "Please indicate the name of the institution"],
      unique: [true, "Institution already exists"],
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Institution ||
  mongoose.model("Institution", InstitutionSchema);
