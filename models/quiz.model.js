const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const questionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      minlength: [5, "Question text is too short"],
    },
    options: {
      type: [String],
      required: true,
      set: (v) => v.map((opt) => opt.trim()),
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: "Provide at least two options",
      },
    },
    correctIndex: {
      type: Number,
      required: true,
      validate: {
        validator: function (v) {
          return this.options && v >= 0 && v < this.options.length;
        },
        message: "correctIndex must point to an existing option",
      },
    },
  },
  { timestamps: true }
);

const quizSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    questions: {
      type: [questionSchema],
      default: [],
    },
    passingScore: {
      type: Number,
      required: true,
      min: [0, "Score cannot be negative"],
      max: [100, "Score cannot exceed 100"],
    },
  },
  { timestamps: true }
);

quizSchema.index({ title: 1 });

export const Quiz = model("Quiz", quizSchema);
