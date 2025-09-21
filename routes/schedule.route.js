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
} = require("../controllers/schedules.controller");
const express = require("express");
const {
  uploadTimetableFile,
} = require("../middleware/uploadTimetable.middleware");

const router = express.Router();

router.post("/", addSchedule);
router.get("/", getSchedules);
router.delete("/:id", deleteSchedule);
router.post("/file-upload", uploadTimetableFile, uploadTimetable);
router.delete("/clear-all/:institutionId", clearInstitutionSchedule);
router.get("/:institutionId", getInstitutionSchedules);
router.post("/program/today-schedule/:institutionId/:day", getProgramSchedule);
router.post("/program/today-classes/:institutionId/:day", getProgramSchedules);
router.patch("/class/:id", updateClass);

module.exports = router;
