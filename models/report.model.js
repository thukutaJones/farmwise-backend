const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema(
  {
    userType: {
      type: String,
      enum: ["registered", "anonymous"],
      required: [true, "Please indicate the user type"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [
        function () {
          return this.userType === "registered";
        },
        "User reference is required for registered users",
      ],
    },
    anonymousId: {
      type: String,
      required: [
        function () {
          return this.userType === "anonymous";
        },
        "User reference is required for registered users",
      ],
    },
    reportType: {
      type: String,
      enum: ["genderBasedViolence", "violence", "corruption", "other"],
      required: [true, "Please provide the type of the report"],
    },
    description: {
      type: String,
      required: [true, "Please indicate what happened"],
    },
    contactMode: {
      type: String,
    },
    contactDetail: {
      type: String,
    },
    reportingFor: {
      type: String,
      enum: ["myself", "someoneIKnow", "child", "anonymousTip"],
      required: [true, "Please specify whom you are reporting for"],
    },
    incidentDate: {
      type: Date,
      required: [true, "Please indicate when the incidence occured"],
    },
    evidence: {
      type: [String],
    },
    location: {
      type: String,
    },
    locationLang: {
      type: Number,
    },
    locationLat: {
      type: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", ReportSchema);
