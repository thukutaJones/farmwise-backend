const Case = require("../models/case.model");
const CaseNote = require("../models/caseNotes.model");
const Report = require("../models/report.model");
const User = require("../models/user.model");
const {
  sendCaseAssignmentNotification,
  sendResolveRequestNotification,
  sendResolveRequestStatus,
} = require("../services/email.service");

exports.assignToStakeholder = async (req, res) => {
  try {
    const { caseId, stakeholderId } = req.params;

    const caseDetails = await Case.findById(caseId);

    if (caseDetails?.status !== "submitted") {
      return res.status(400).json({
        status: "failed",
        message: "Sorry but this case can not the assigned",
      });
    }

    const assignedCase = await Case.findByIdAndUpdate(
      caseId,
      {
        assignedTo: stakeholderId,
        status: "underReview",
      },
      { $new: true }
    );

    if (!assignedCase) {
      return res
        .status(404)
        .json({ status: "failed", error: "Case not found" });
    }

    const stakeHolderDetails = await User.findById(stakeholderId).select(
      "email"
    );

    await sendCaseAssignmentNotification(stakeHolderDetails?.email);

    res
      .status(200)
      .json({ status: "success", message: "Case successfully aassigned" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCases = async (req, res) => {
  try {
    const cases = await Case.find({})
      .populate("report")
      .populate("report")
      .populate({
        path: "assignedTo",
      })
      .populate({
        path: "caseNotes",
        populate: { path: "addedBy" },
      });
    res.status(200).json({ status: "success", cases });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStakeholderCases = async (req, res) => {
  try {
    const { stakeholderId } = req.params;

    const cases = await Case.find({ assignedTo: stakeholderId })
      .populate("report")
      .populate({
        path: "assignedTo",
      });

    res.status(200).json({ status: "success", cases });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserCases = async (req, res) => {
  try {
    const { id, userType } = req.params;

    const reportFilter =
      userType === "anonymous" ? { anonymousId: id } : { user: id };

    const reports = await Report.find(reportFilter).select("_id");

    const reportIds = reports.map((r) => r._id);

    const cases = await Case.find({ report: { $in: reportIds } })
      .populate("report")
      .populate({
        path: "assignedTo",
      })
      .populate({
        path: "caseNotes",
        populate: { path: "addedBy" },
      });

    res.status(200).json({ status: "success", cases });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addCaseNote = async (req, res) => {
  try {
    const { caseId } = req.params;
    const { text, userType, id } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Note text cannot be empty" });
    }

    const existingCase = await Case.findById(caseId);
    if (!existingCase) {
      return res.status(404).json({ error: "Case not found" });
    }

    const newNote = await CaseNote.create({
      case: caseId,
      text: text.trim(),
      ...(userType === "anonymous" ? { anonymousId: id } : { addedBy: id }),
      userType,
    });

    existingCase.caseNotes = existingCase.caseNotes || [];
    existingCase.caseNotes.push(newNote._id);
    await existingCase.save();

    res.status(201).json({
      status: "success",
      message: "Note added successfully",
      note: newNote,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.editCaseNote = async (req, res) => {
  try {
    const { caseId, noteId } = req.params;
    const userId = req.user?.id;
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Note text cannot be empty" });
    }

    const existingCase = await Case.findById(caseId);
    if (!existingCase) {
      return res.status(404).json({ error: "Case not found" });
    }

    const note = await CaseNote.findById(noteId);
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    if (!note.case.equals(caseId)) {
      return res
        .status(400)
        .json({ error: "Note does not belong to this case" });
    }

    // Check authorization
    if (
      (note.userType === "registered" && !note.addedBy.equals(userId)) ||
      (note.userType === "anonymous" &&
        note.anonymousId !== req.body.anonymousId)
    ) {
      return res
        .status(403)
        .json({ error: "Not authorized to edit this note" });
    }

    note.text = text.trim();
    note.updatedAt = new Date();
    await note.save();

    res.status(200).json({
      status: "success",
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCaseNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const userId = req.user?.id;

    const note = await CaseNote.findById(noteId);
    if (!note) {
      return res
        .status(404)
        .json({ status: "failed", message: "Note not found" });
    }

    // Authorization check
    if (
      (note.userType === "registered" && !note.addedBy.equals(userId)) ||
      (note.userType === "anonymous" &&
        note.anonymousId !== req.body.anonymousId)
    ) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this note" });
    }

    await CaseNote.findByIdAndDelete(noteId);

    // Remove reference from Case
    await Case.findByIdAndUpdate(note.case, {
      $pull: { caseNotes: note._id },
    });

    res
      .status(200)
      .json({ status: "success", message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.requestMarkResolved = async (req, res) => {
  try {
    const { caseId } = req.params;
    const caseDetails = await Case.findById(caseId);

    if (caseDetails?.status === "resolved") {
      return res.status(400).json({
        status: "failed",
        message: "This case is already resolved",
      });
    }
    const resolveRequestedCase = await Case.findByIdAndUpdate(
      caseId,
      { status: "resolveRequested" },
      { $new: true }
    );
    if (!resolveRequestedCase) {
      return res
        .status(404)
        .json({ status: "failed", error: "Case not found" });
    }

    const superAdminDetails = await User.findOne({ role: "superAdmin" });

    await sendResolveRequestNotification(superAdminDetails?.email);

    res.status(200).json({
      status: "success",
      message: "Resolve requset sent successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.approveDeclineResolveRequest = async (req, res) => {
  try {
    const { status, caseId } = req.params;
    console.log(req.params);

    if (status !== "approved" && status !== "declined") {
      return res
        .status(400)
        .json({ status: "failed", message: "Inavlid status" });
    }
    const caseDetails = await Case.findById(caseId).populate("assignedTo");

    if (caseDetails?.status === "resolved") {
      return res.status(400).json({
        status: "failed",
        message: "This case is already resolved",
      });
    }

    if (status === "approved") {
      const resolvedCase = await Case.findByIdAndUpdate(
        caseId,
        { status: "resolved" },
        { $new: true }
      );
      if (!resolvedCase) {
        return res
          .status(404)
          .json({ status: "failed", error: "Case not found" });
      }
    } else {
      const resolvedCase = await Case.findByIdAndUpdate(
        caseId,
        { status: "underReview" },
        { $new: true }
      );
      if (!resolvedCase) {
        return res
          .status(404)
          .json({ status: "failed", error: "Case not found" });
      }
    }

    await sendResolveRequestStatus(caseDetails?.assignedTo?.email, status);

    res.status(200).json({
      status: "success",
      message: `Case resolve request ${status} successfully!!`,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
