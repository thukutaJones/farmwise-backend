const Category = require("../models/category.model");

exports.createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    if (!name || !slug) {
      return res.status(400).json({
        status: "failed",
        error: "Please indicate the category name and slug",
      });
    }
    const existingCategoryName = await Category.findOne({ name });
    if (existingCategoryName) {
      return res
        .status(400)
        .json({ status: "failed", error: "Category name already exists" });
    }

     const existingCategorySlug = await Category.findOne({ slug });
    if (existingCategorySlug) {
      return res
        .status(400)
        .json({ status: "failed", error: "Category slug already exists" });
    }
    await Category.create({ name, slug, description });
    res
      .status(201)
      .json({ status: "success", message: "Category added successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message, status: "failed" });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ status: "success", categories });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(200).json({ status: "success", category });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res
      .status(200)
      .json({ status: "success", message: "Category updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message, status: "failed" });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res
      .status(200)
      .json({ status: "success", message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};
