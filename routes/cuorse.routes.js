const express = require("express");
const router = express.Router();

const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCourseBySlug,
} = require("../controllers/course.controller");
const { authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadThumbnail.middleware");

// ========================= COURSE ROUTES =========================

// Create a new course
router.post(
  "/",
  authorize(["admin"]),
  upload.single("thumbnail"),
  createCourse
);

// Get all courses
router.get("/", authorize(["admin", "farmer", "instructor"]), getAllCourses);

// Get a single course by ID
router.get("/:id", authorize(["admin", "farmer", "instructor"]), getCourseById);

// Get a single course by Slug
router.get(
  "/slug/:slug",
  authorize(["admin", "farmer", "instructor"]),
  getCourseBySlug
);

// Update a course by ID
router.put("/:id", authorize(["admin"]), updateCourse);

// Delete a course by ID
router.delete("/:id", authorize(["admin"]), deleteCourse);

module.exports = router;
