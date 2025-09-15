const Institution = require("../models/institution.model");

exports.createInstitution = async (req, res) => {
  try {
    const { name, code, description } = req.body;
    if (!name || !code) {
      return res.status(400).json({
        status: "failed",
        error: "Please indicate the institution name and code",
      });
    }
    const existingInsitution = await Institution.findOne({ name, code });
    if (existingInsitution) {
      return res
        .status(400)
        .json({ status: "failed", error: "Insitution aleady exists" });
    }
    await Institution.create({ name, code, description });
    res
      .status(201)
      .json({ status: "success", message: "Institution added successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message, status: "failed" });
  }
};

exports.getInstitutions = async (req, res) => {
  try {
    const institutions = await Institution.find();
    res.status(200).json({ status: "success", institutions });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};

exports.getInstitutionById = async (req, res) => {
  try {
    const institution = await Institution.findById(req.params.id);
    if (!institution) {
      return res.status(404).json({ error: "Institution not found" });
    }
    res.status(200).json({ status: "success", institution });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};

exports.updateInstitution = async (req, res) => {
  try {
    const institution = await Institution.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!institution) {
      return res.status(404).json({ error: "Institution not found" });
    }
    res
      .status(200)
      .json({ status: "success", message: "Institution updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message, status: "failed" });
  }
};

exports.deleteInstitution = async (req, res) => {
  try {
    const institution = await Institution.findByIdAndDelete(req.params.id);
    if (!institution) {
      return res.status(404).json({ error: "Institution not found" });
    }
    res
      .status(200)
      .json({ status: "success", message: "Institution deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message, status: "failed" });
  }
};
