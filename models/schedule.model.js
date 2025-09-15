const mongoose = require("mongoose");

const ScheduleSchema = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: [true, "Innstitution is required"],
    },
    day: {
      type: String,
      required: [true, "Please indicate the day of the schedule"],
    },
    programLevelCodes: [
      {
        type: String,
      },
    ],
    course: {
      type: String,
      required: [true, "Please indicate the name of the course"],
    },
    classRoom: {
      type: String,
      required: [true, "Please indicate the name of the classroom"],
    },
    time: {
      type: String,
      required: [true, "Please indicate the time of the scedule"],
    },
    lecturer: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Schedule", ScheduleSchema);
