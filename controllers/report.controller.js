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
      location,
      locationLang,
      locationLat,
    } = req.body;

    // Handle files
    let evidence = [];
    if (req.files && req.files.length > 0) {
      evidence = req.files.map((file) => `/uploads/evidences/${file.filename}`);
    }

    // Validate required fields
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
        .json({
          status: "failed",
          error: "Please fill in all required fields",
        });
    }

    // Create Report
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

    // Auto create Case tied to the report
    const newCase = await Case.create({ report: newReport._id });

    res.status(201).json({
      status: "success",
      message: "Report submitted successfully",
      reportId: newReport._id,
      caseId: newCase?._id,
    });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find({}).populate("user");

    res.status(200).json({ status: "success", reports });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserReports = async (req, res) => {
  try {
    const { id, userType } = req.params;

    const reportFilter =
      userType === "anonymous" ? { anonymousId: id } : { user: id };

    const reports = await Report.find(reportFilter);

    res.status(200).json({ status: "success", reports });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
