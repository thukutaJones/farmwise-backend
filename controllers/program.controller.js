const Program = require("../models/program.model");
const Institution = require("../models/institution.model");
const mongoose = require("mongoose");

// CREATE a program
exports.createProgram = async (req, res) => {
  try {
    const { name, levels, institution } = req.body;

    if (!name || !institution) {
      return res
        .status(400)
        .json({ status: "failed", error: "Name and institution are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(institution)) {
      return res
        .status(400)
        .json({ status: "failed", error: "Invalid institution ID" });
    }

    const institutionExists = await Institution.findById(institution);
    if (!institutionExists) {
      return res
        .status(404)
        .json({ status: "failed", error: "Institution not found" });
    }

    // Check uniqueness per institution
    const existingProgram = await Program.findOne({ name, institution });
    if (existingProgram) {
      return res
        .status(400)
        .json({ status: "failed", error: "Program already exists for this institution" });
    }

    const program = await Program.create({ name, levels, institution });
    res.status(201).json({ status: "success", program });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// GET all programs (optionally filter by institution)
exports.getPrograms = async (req, res) => {
  try {
    const { institution } = req.query;
    const filter = institution ? { institution } : {};

    const programs = await Program.find(filter)
      .populate("institution", "name code description")
      .sort({ createdAt: -1 });

    res.status(200).json({ status: "success", programs });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// GET single program by ID
exports.getProgramById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "failed", error: "Invalid program ID" });
    }

    const program = await Program.findById(id).populate(
      "institution",
      "name code description"
    );

    if (!program) {
      return res.status(404).json({ status: "failed", error: "Program not found" });
    }

    res.status(200).json({ status: "success", program });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// UPDATE program
exports.updateProgram = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, levels, institution } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "failed", error: "Invalid program ID" });
    }

    const program = await Program.findById(id);
    if (!program) {
      return res.status(404).json({ status: "failed", error: "Program not found" });
    }

    if (institution) {
      if (!mongoose.Types.ObjectId.isValid(institution)) {
        return res
          .status(400)
          .json({ status: "failed", error: "Invalid institution ID" });
      }
      const institutionExists = await Institution.findById(institution);
      if (!institutionExists) {
        return res
          .status(404)
          .json({ status: "failed", error: "Institution not found" });
      }
      program.institution = institution;
    }

    if (name) program.name = name;
    if (levels) program.levels = levels;

    await program.save();

    res.status(200).json({ status: "success", program });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// DELETE program
exports.deleteProgram = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "failed", error: "Invalid program ID" });
    }

    const program = await Program.findByIdAndDelete(id);
    if (!program) {
      return res.status(404).json({ status: "failed", error: "Program not found" });
    }

    res.status(200).json({ status: "success", message: "Program deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};

// GET programs grouped by institution
exports.getProgramsByInstitution = async (req, res) => {
  try {
    const { institutionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(institutionId)) {
      return res
        .status(400)
        .json({ status: "failed", error: "Invalid institution ID" });
    }

    const programs = await Program.find({ institution: institutionId }).sort({
      name: 1,
    });

    res.status(200).json({ status: "success", programs });
  } catch (error) {
    res.status(500).json({ status: "failed", error: error.message });
  }
};
