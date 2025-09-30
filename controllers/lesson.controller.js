const Lesson = require("../models/lesson.model");
const Course = require("../models/course.model");

// ========================= CREATE LESSON =========================
exports.createLesson = async (req, res) => {
  try {
    const { title, course, notes, order, quiz } = req.body;

    if (!title || !course || order === undefined) {
      return res
        .status(400)
        .json({ error: "Title, course, and order are required" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "Video file is required" });
    }

    const videoUrl = `/uploads/videos/${req.file.filename}`;

    // Ensure course exists
    const courseDoc = await Course.findById(course);
    if (!courseDoc) {
      return res.status(404).json({ error: "Course not found" });
    }

    // Create lesson
    const lesson = await Lesson.create({
      title,
      course,
      videoUrl,
      notes,
      order,
      quiz,
    });

    // Push lesson into course.lessons
    courseDoc.lessons.push(lesson._id);
    await courseDoc.save();

    const populatedLesson = await Lesson.findById(lesson._id)
      .populate("course", "title slug")
      .populate("quiz", "title");

    return res.status(201).json({
      status: "success",
      message: "Lesson created successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET ALL LESSONS =========================
exports.getAllLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find()
      .populate("course", "title slug")
      .populate("quiz", "title");

    res.status(200).json({ status: "success", lessons });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= GET SINGLE LESSON =========================
exports.getLessonById = async (req, res) => {
  try {
    const { id } = req.params;
    const lesson = await Lesson.findById(id)
      .populate("course", "title slug")
      .populate("quiz", "title");

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    res.status(200).json({ status: "success", lesson });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= UPDATE LESSON =========================
exports.updateLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedLesson = await Lesson.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    })
      .populate("course", "title slug")
      .populate("quiz", "title");

    if (!updatedLesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Lesson updated successfully",
      lesson: updatedLesson,
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// ========================= DELETE LESSON =========================
exports.deleteLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const lesson = await Lesson.findById(id);

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    // Remove lesson from course.lessons
    await Course.findByIdAndUpdate(lesson.course, {
      $pull: { lessons: lesson._id },
    });

    // Delete lesson
    await lesson.deleteOne();

    res.status(200).json({
      status: "success",
      message: "Lesson deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};
