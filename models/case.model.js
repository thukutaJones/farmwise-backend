const mongoose = require("mongoose");
const CaseSchema = new mongoose.Schema(
  {
    report: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Report",
      required: [true, "Please indicate the report for this case"],
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    caseNotes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CaseNote",
      },
    ],
    status: {
      type: String,
      enum: [
        "submitted",
        "underReview",
        "referred",
        "resolveRequested",
        "resolved",
      ],
      default: "submitted",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Case", CaseSchema);
