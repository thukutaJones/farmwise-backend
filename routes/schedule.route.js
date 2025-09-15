const {
  uploadTimetable,
  clearInstitutionSchedule,
  getInstitutionSchedules,
  getProgramSchedule,
} = require("../controllers/schedules.controller");
const express = require("express");
const {
  uploadTimetableFile,
} = require("../middleware/uploadTimetable.middleware");

const router = express.Router();

router.post("/file-upload", uploadTimetableFile, uploadTimetable);
router.delete("/clear-all/:institutionId", clearInstitutionSchedule);
router.get("/:institutionId", getInstitutionSchedules);
router.get(
  "/program/today-schedule/:institutionId/:programCode/:day",
  getProgramSchedule
);

module.exports = router;
