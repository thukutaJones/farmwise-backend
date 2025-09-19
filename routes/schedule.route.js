const {
  uploadTimetable,
  clearInstitutionSchedule,
  getInstitutionSchedules,
  getProgramSchedule,
  getSchedules,
  addSchedule,
  deleteSchedule,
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

module.exports = router;
