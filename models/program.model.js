const mongoose = require("mongoose");

const ProgramSchem = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: [true, "Innstitution is required"],
    },
    name: {
      type: String,
      required: [true, "Please indicate the name of the program"],
      unique: [true, "program already exists"],
    },
    levels: [
      {
        name: {
          type: String,
        },
        codes: [
          {
            type: String,
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Program", ProgramSchem);
