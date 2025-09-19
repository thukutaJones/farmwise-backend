const { default: mongoose } = require("mongoose");
const Schedule = require("../models/schedule.model");
const {
  extractSchedulesMzuni,
  extractSchedulesMust,
} = require("../utils/schedule.utils");
const Institution = require("../models/institution.model");

exports.uploadTimetable = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const { institution } = req.body;

    if (!institution) {
      return res
        .status(400)
        .json({ status: "failed", error: "Institution is required" });
    }

    const institutionDetails = await Institution.findById(institution);
    let schedules = [];

    if (institutionDetails.code === "MZUNI") { 
      schedules = extractSchedulesMzuni(req.file.buffer, institution);
    } else if (institutionDetails.code === "MUST") {
      schedules = extractSchedulesMust(req.file.buffer, institution);
    }

    if (!schedules?.length) {
      return res
        .status(400)
        .json({ status: "failed", error: "Unable to read timetable data" });
    }

    await Schedule.insertMany(schedules);

    res.status(200).json({
      status: "success",
      message: "Schedules uploaded successfully",
      count: schedules.length,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", error: error.message });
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
    res.status(500).json({ status: "failed", error: error.message });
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
    res.status(500).json({ status: "failed", error: error.message });
  }
};

exports.getProgramSchedule = async (req, res) => {
  try {
    const { day, institutionId } = req.params;
    const { programCode } = req.body;

    console.log(programCode, institutionId, day);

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

    console.log("Schedules: ", schedules);

    res.status(200).json({
      status: "success",
      count: schedules.length,
      schedules,
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find().populate("institution");
    res.status(200).json({ status: "success", schedules });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

exports.addSchedule = async (req, res) => {
  try {
    const { institution, programLevelCodes, course, time, day, classRoom } =
      req.body;

    if (
      !institution ||
      !programLevelCodes?.length ||
      !course ||
      !time ||
      !day ||
      !classRoom
    ) {
      return res.status(400).json({
        status: "failed",
        error: "Please fill in all required fields",
      });
    }
    await Schedule.create({
      institution,
      programLevelCodes,
      course,
      classRoom,
      time,
      classRoom,
      day: day?.toLowerCase(),
    });

    res
      .status(200)
      .json({ status: "success", message: "Schedule added successfully" });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// DELETE schedule
exports.deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ status: "failed", error: "Invalid schedule ID" });
    }

    const deletedSchedule = await Schedule.findByIdAndDelete(id);
    if (!deletedSchedule) {
      return res
        .status(404)
        .json({ status: "failed", error: "schedule not found" });
    }

    res
      .status(200)
      .json({ status: "success", message: "schedule deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", error: error.message });
  }
};
