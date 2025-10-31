const express = require("express");
const router = express.Router();

const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCourseBySlug,
  getAllCourseContents,
} = require("../controllers/course.controller");
const { authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadImage.middleware");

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
router.put(
  "/:id",
  authorize(["admin"]),
  upload.single("thumbnail"),
  updateCourse
);

// Delete a course by ID
router.delete("/:id", authorize(["admin"]), deleteCourse);

// Get all courses contents
router.get("/:id/all-content", authorize(["admin"]), getAllCourseContents);

module.exports = router;
