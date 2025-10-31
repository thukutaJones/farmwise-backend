const Course = require("../models/course.model");
const slugify = require("slugify");

// ========================= CREATE COURSE =========================
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, language, lessons } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: "Title and category are required" });
    }

    const slug = slugify(title, { lower: true, strict: true });

    // Ensure slug is unique
    const existing = await Course.findOne({ slug });
    if (existing) {
      return res
        .status(400)
        .json({ error: "Course with this title/slug already exists" });
    }

    // Check uploaded file
    let thumbnailUrl = null;
    if (req.file) {
      console.log("provided")
      thumbnailUrl = `/uploads/thumbnails/${req.file.filename}`;
    }

    await Course.create({
      title,
      slug,
      description,
      category,
      language,
      thumbnailUrl,
      lessons,
    });

    return res.status(201).json({
      status: "success",
      message: "Course created successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET ALL COURSES =========================
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("category");

    res.status(200).json({ status: "success", courses });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET ALL COURSES CONTENTS =========================
exports.getAllCourseContents = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id)
      .populate("category")
      .populate("lessons");

    if (!course) {
      return res
        .status(404)
        .json({ status: "failed", error: "Course not found" });
    }

    res.status(200).json({ status: "success", course });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET SINGLE COURSE =========================
exports.getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id).populate("category");

    if (!course) {
      return res
        .status(404)
        .json({ status: "failed", error: "Course not found" });
    }

    res.status(200).json({ status: "success", course });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET SINGLE COURSE BY SLUG =========================
exports.getCourseBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const course = await Course.findOne({ slug })
      .populate("category")
      .populate("lessons", "title");

    if (!course) {
      return res
        .status(404)
        .json({ status: "failed", error: "Course not found" });
    }

    res.status(200).json({ status: "success", course });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= UPDATE COURSE =========================
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    console.log(updateData)

    if (updateData.title) {
      updateData.slug = slugify(updateData.title, {
        lower: true,
        strict: true,
      });
    }

    const updatedCourse = await Course.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate("category", "name")
      .populate("lessons");

    if (!updatedCourse) {
      return res
        .status(404)
        .json({ status: "failed", error: "Course not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Course updated successfully",
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= DELETE COURSE =========================
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
      return res
        .status(404)
        .json({ status: "failed", error: "Course not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};
