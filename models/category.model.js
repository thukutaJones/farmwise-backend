const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please indicate the name of the category"],
      unique: [true, "Category name already exists"],
    },
    slug: {
      type: String,
      required: [true, "Please indicate the slug of the category"],
      unique: [true, "Category slug already exists"],
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
