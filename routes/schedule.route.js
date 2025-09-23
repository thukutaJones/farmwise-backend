const {
  uploadTimetable,
  clearInstitutionSchedule,
  getInstitutionSchedules,
  getProgramSchedule,
  getSchedules,
  addSchedule,
  deleteSchedule,
  getProgramSchedules,
  updateClass,
  getProgramClasses,
} = require("../controllers/schedules.controller");
const express = require("express");
const {
  uploadTimetableFile,
} = require("../middleware/uploadTimetable.middleware");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["admin"]), addSchedule);
router.get("/", authorize(["classRep", "student", "admin"]), getSchedules);
router.delete("/:id", authorize(["admin"]), deleteSchedule);
router.post(
  "/file-upload",
  authorize(["admin"]),
  uploadTimetableFile,
  uploadTimetable
);
router.delete(
  "/clear-all/:institutionId",
  authorize(["admin"]),
  clearInstitutionSchedule
);
router.get(
  "/:institutionId",
  authorize(["classRep", "student", "admin"]),
  getInstitutionSchedules
);
router.post(
  "/program/today-schedule/:institutionId/:day",
  authorize(["classRep", "student", "admin"]),
  getProgramSchedule
);
router.post(
  "/program/today-classes/:institutionId/:day",
  authorize(["classRep", "student", "admin"]),
  getProgramSchedules
);
router.patch("/class/:id", authorize(["classRep", "admin"]), updateClass);
router.post("/program/:institutionId", getProgramClasses);

module.exports = router;
