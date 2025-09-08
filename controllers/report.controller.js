const Report = require("../models/report.model");
const Case = require("../models/case.model");

exports.createReport = async (req, res) => {
  try {
    const {
      userType,
      reportType,
      user,
      anonymousId,
      description,
      contactMode,
      contactDetail,
      reportingFor,
      incidentDate,
      evidence,
      location,
      locationLang,
      locationLat,
    } = req.body;

    if (
      !userType ||
      !reportType ||
      !description ||
      !contactMode ||
      !contactDetail ||
      !reportingFor ||
      !incidentDate
    ) {
      return res
        .status(400)
        .json({ status: "failed", error: "Please fill in all required field" });
    }

    const newReport = await Report.create({
      userType,
      reportType,
      user,
      anonymousId,
      description,
      contactMode,
      contactDetail,
      reportingFor,
      incidentDate,
      evidence,
      location,
      locationLang,
      locationLat,
    });

    await Case.create({ report: newReport?._id });

    res
      .status(201)
      .json({ status: "success", message: "Report submitted successfuly" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find({});

    res.status(200).json({ status: "success", reports });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
