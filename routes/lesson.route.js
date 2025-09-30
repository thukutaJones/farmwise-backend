const express = require("express");
const router = express.Router();
const uploadVideo = require("../middleware/uploadVideo.middleware");

const {
  createLesson,
  getAllLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} = require("../controllers/lesson.controller");

// Create lesson with video upload
router.post("/", uploadVideo.single("video"), createLesson);

// Get all lessons
router.get("/", getAllLessons);

// Get single lesson
router.get("/:id", getLessonById);

// Update lesson (optionally allow re-uploading video)
router.put("/:id", uploadVideo.single("video"), updateLesson);

// Delete lesson
router.delete("/:id", deleteLesson);

module.exports = router;
