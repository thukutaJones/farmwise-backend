const User = require("../models/user.model");
const Case = require("../models/case.model");
const Report = require("../models/report.model");
const Stakeholder = require("../models/stakeholder.model");

async function countCases({ status, userId, anonymousId, stakeholderId }) {
  const matchStage = {};

  if (status) {
    const statusArray = Array.isArray(status) ? status : [status];
    matchStage.status = { $in: statusArray };
  }

  const orFilters = [];

  if (userId) {
    orFilters.push({
      "reportDoc.userType": "registered",
      "reportDoc.user": userId,
    });
  }

  if (anonymousId) {
    orFilters.push({
      "reportDoc.userType": "anonymous",
      "reportDoc.anonymousId": anonymousId,
    });
  }

  if (stakeholderId) {
    // Stakeholder case: no need for $lookup into Report
    const count = await Case.countDocuments({
      ...matchStage,
      assignedTo: stakeholderId,
    });
    return count;
  }

  if (orFilters.length === 0) {
    throw new Error("Provide either userId, anonymousId, or stakeholderId");
  }

  const count = await Case.aggregate([
    { $match: matchStage },
    {
      $lookup: {
        from: "reports",
        localField: "report",
        foreignField: "_id",
        as: "reportDoc",
      },
    },
    { $unwind: "$reportDoc" },
    { $match: { $or: orFilters } },
    { $count: "total" },
  ]);

  return count[0]?.total || 0;
}

exports.userDashboardStats = async (req, res) => {
  try {
    const { userType, id } = req.params;

    const filter =
      userType === "anonymous" ? { anonymousId: id } : { userId: id };

    const submitted = await countCases({ status: "submitted", ...filter });
    const underReview = await countCases({
      status: "underReview",
      ...filter,
    });
    const resolveRequested = await countCases({
      status: "resolveRequested",
      ...filter,
    });
    const resolved = await countCases({ status: "resolved", ...filter });
    const allCases = await countCases({ ...filter });

    res.status(200).json({
      status: "success",
      stats: {
        submitted,
        underReview: Number(underReview) + Number(resolveRequested),
        resolved,
        allCases,
      },
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error?.message });
  }
};

exports.getAdminDashboardStats = async (req, res) => {
  try {
    const allCases = await Case.countDocuments({});
    const resolved = await Case.countDocuments({ status: "resolved" });
    const underReview = await Case.countDocuments({ status: "underReview" });
    const resolveRequested = await Case.countDocuments({
      status: "resolveRequested",
    });
    const submitted = await Case.countDocuments({ status: "submitted" });

    const stakeholders = await Stakeholder.countDocuments({});

    const users = await User.countDocuments({ role: "user" });
    const stakeholderUsers = await User.countDocuments({ role: "stakeholder" });
    const admins = await User.countDocuments({ role: "admin" });
    const superAdmins = await User.countDocuments({ role: "superAdmin" });

    res.status(200).json({
      status: "success",
      stats: {
        allCases,
        users,
        resolved,
        stakeholders,
        userDistribution: {
          admins,
          superAdmins,
          stakeholders: stakeholderUsers,
          users,
        },
        casesDistribution: {
          submitted,
          underReview: Number(underReview) + Number(resolveRequested),
          resolved,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error?.message });
  }
};

exports.getStakeholderDashboardStats = async (req, res) => {
  try {
    const { id } = req.params;
    const allCases = await Case.countDocuments({ assignedTo: id });
    const underReview = await countCases({
      stakeholderId: id,
      status: "underReview",
    });
    const resolved = await countCases({
      stakeholderId: id,
      status: "resolved",
    });
    const resolveRequested = await countCases({
      stakeholderId: id,
      status: "resolveRequested",
    });

    res.status(200).json({
      status: "success",
      stats: {
        allCases,
        underReview,
        resolved,
        resolveRequested,
      },
    });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error?.message });
  }
};
