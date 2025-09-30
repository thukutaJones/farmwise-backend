const { default: mongoose } = require("mongoose");
const Schedule = require("../models/schedule.model");
const Classes = require("../models/classes.model");
const { notifyClassUpdate } = require("../utils/notifyClassUpdate.util");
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

    const institutionDetails = await Institution.findById(institutionId);
    if (institutionDetails?.status === "closed") {
      return res.status(200).json({
        status: "closed",
        message: "Your institutin is currently closed",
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
    res.status(500).json({ status: "failed", error: error.message });
  }
};

exports.getProgramSchedules = async (req, res) => {
  try {
    const { day, institutionId } = req.params;
    const { programCode } = req.body;
    console.log(
      `Day: ${day}, InstitutionId: ${institutionId}, ProgramCode: ${programCode}`
    );

    if (!programCode || !day || !institutionId) {
      return res.status(400).json({
        status: "failed",
        error: "programCode, day and institutionId are required",
      });
    }

    const institutionDetails = await Institution.findById(institutionId);
    if (institutionDetails?.status === "closed") {
      return res.status(200).json({
        status: "closed",
        message: "Your institutin is currently closed",
      });
    }

    // start/end of *today’s* calendar date
    const now = new Date();
    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const endOfToday = new Date(now.setHours(23, 59, 59, 999));

    const parseStartTime = (timeStr) => {
      if (!timeStr) return 0;
      const [start] = timeStr.split("-");
      let [hours, minutes] = start.match(/\d+/g).map(Number);
      if (/PM/i.test(start) && hours !== 12) hours += 12;
      if (/AM/i.test(start) && hours === 12) hours = 0;
      return hours * 60 + minutes;
    };

    // 1) Only today's classes
    // 2) Populate schedule filtered by weekday + institution + program
    const classes = await Classes.find({
      createdAt: { $gte: startOfToday, $lte: endOfToday },
    })
      .populate({
        path: "schedule",
        match: {
          institution: institutionId,
          day: day.toLowerCase(), // store days lowercased for consistency
          programLevelCodes: { $in: programCode },
        },
        options: { lean: true },
      })
      .lean();

    // remove classes whose schedule didn’t match the populate filter
    const filtered = classes.filter((cls) => cls.schedule);

    // sort by the populated schedule’s start time
    filtered.sort(
      (a, b) =>
        parseStartTime(a.schedule.time) - parseStartTime(b.schedule.time)
    );
    res.status(200).json({
      status: "success",
      count: filtered.length,
      classes: filtered,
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

exports.updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const allowedFields = ["status", "lecture"];
    const updateKeys = Object.keys(updates);

    const invalidKeys = updateKeys.filter((k) => !allowedFields.includes(k));
    if (invalidKeys.length > 0) {
      return res.status(400).json({
        status: "failed",
        message: `Only these fields can be updated: ${allowedFields.join(
          ", "
        )}`,
      });
    }

    // find current doc to compare
    const existing = await Classes.findById(id);
    if (!existing) {
      return res
        .status(404)
        .json({ status: "failed", message: "Class not found" });
    }

    const updatedClass = await Classes.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("schedule");

    // figure out what actually changed
    const changedFields = {};
    allowedFields.forEach((f) => {
      if (updates[f] && updates[f] !== existing[f]) changedFields[f] = true;
    });

    // trigger notifications only if something really changed
    if (Object.keys(changedFields).length > 0) {
      await notifyClassUpdate(updatedClass, changedFields);
    }

    res.status(200).json({ status: "success" });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

exports.getProgramClasses = async (req, res) => {
  try {
    const { institutionId } = req.params;
    const { programCode } = req.body;

    if (!programCode || !institutionId) {
      return res.status(400).json({
        status: "failed",
        message: "programCode and institutionId are required",
      });
    }

    // Find classes whose linked schedule matches the institution + programCode
    const classes = await Classes.find()
      .populate({
        path: "schedule",
        match: {
          institution: institutionId,
          programLevelCodes: { $in: programCode },
        },
      })
      .lean();

    // Filter out any class without a matching schedule
    const filtered = classes.filter((cls) => cls.schedule);

    // Sort by schedule start time (across all days)
    const parseStartTime = (timeStr) => {
      if (!timeStr) return 0;
      const [start] = timeStr.split("-");
      let [hours, minutes] = start.match(/\d+/g).map(Number);
      if (/PM/i.test(start) && hours !== 12) hours += 12;
      if (/AM/i.test(start) && hours === 12) hours = 0;
      return hours * 60 + (minutes || 0);
    };

    filtered.sort(
      (a, b) =>
        parseStartTime(a.schedule.time) - parseStartTime(b.schedule.time)
    );

    // Shape response
    const result = filtered.map((cls) => ({
      classId: cls._id,
      status: cls.status,
      lectureNotes: cls.lecture,
      scheduleId: cls.schedule._id,
      course: cls.schedule.course,
      classRoom: cls.schedule.classRoom,
      day: cls.schedule.day,
      time: cls.schedule.time,
      lecturer: cls.schedule.lecturer || "",
      createdAt: cls.createdAt,
      updatedAt: cls.updatedAt,
    }));

    res.status(200).json({
      status: "success",
      count: result.length,
      classes: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "failed", error: err.message });
  }
};
