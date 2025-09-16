const Schedule = require("../models/schedule.model");
const { extractSchedules } = require("../utils/schedule.utils");

exports.uploadTimetable = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const { institution } = req.body;

    if (!institution) {
      return res
        .status(400)
        .json({ status: "failed", message: "Institution is required" });
    }

    const schedules = extractSchedules(req.file.buffer, institution);

    if (!schedules.length) {
      return res
        .status(400)
        .json({ status: "failed", message: "No valid timetable data found" });
    }

    await Schedule.insertMany(schedules);

    res.status(200).json({
      status: "success",
      message: "Schedules uploaded successfully",
      count: schedules.length,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", message: error.message });
  }
};

exports.clearInstitutionSchedule = async (req, res) => {
  try {
    const { institutionId } = req.params;
    await Schedule.deleteMany({ institution: institutionId });
    res.status(200).json({
      status: "success",
      message: "Schedules for institution cleared successfully!!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", message: error.message });
  }
};

exports.getInstitutionSchedules = async (req, res) => {
  try {
    const { institutionId } = req.params;
    const schedules = await Schedule.find({ institution: institutionId });
    res.status(200).json({
      status: "success",
      schedules,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", message: error.message });
  }
};

exports.getProgramSchedule = async (req, res) => {
  try {
    const { day, institutionId } = req.params;
    const { programCode } = req.body

    console.log(programCode)

    if (!programCode || !day || !institutionId) {
      return res.status(400).json({
        status: "failed",
        message: "programCode, day and institutionId are required",
      });
    }

    // Fetch schedules without sorting
    let schedules = await Schedule.find({
      institution: institutionId,
      day,
      programLevelCodes: { $in: programCode },
    }).lean(); // use lean() for plain JS objects

    // Sort schedules by start time
    const parseStartTime = (timeStr) => {
      if (!timeStr) return 0;
      const [start] = timeStr.split("-");
      let [hours, minutes] = start.match(/\d+/g).map(Number);
      if (/PM/i.test(start) && hours !== 12) hours += 12;
      if (/AM/i.test(start) && hours === 12) hours = 0;
      return hours * 60 + minutes; // total minutes
    };

    schedules.sort((a, b) => parseStartTime(a.time) - parseStartTime(b.time));

    res.status(200).json({
      status: "success",
      count: schedules.length,
      schedules,
    });
  } catch (error) {
    res.status(500).json({ status: "failed", message: error.message });
  }
};
