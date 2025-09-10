const Stakeholder = require("../models/stakeholder.model");

exports.createStakeholder = async (req, res) => {
  try {
    const stakeholder = await Stakeholder.create(req.body);
    res.status(201).json(stakeholder);
  } catch (error) {
    if (error?.code === 11000 && error?.keyPattern?.name) {
      return res.status(400).json({ error: "Stakeholder name already exists" });
    }
    res.status(400).json({ error: error?.message });
  }
};

exports.getStakeholders = async (req, res) => {
  try {
    const stakeholders = await Stakeholder.find();
    res.status(200).json({ status: "success", stakeholders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStakeholderById = async (req, res) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id);
    if (!stakeholder) {
      return res.status(404).json({ error: "Stakeholder not found" });
    }
    res.status(200).json(stakeholder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateStakeholder = async (req, res) => {
  try {
    const stakeholder = await Stakeholder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!stakeholder) {
      return res.status(404).json({ error: "Stakeholder not found" });
    }
    res.status(200).json(stakeholder);
  } catch (error) {
    if (error?.code === 11000 && error?.keyPattern?.name) {
      return res.status(400).json({ error: "Stakeholder name already exists" });
    }
    res.status(400).json({ error: error?.message });
  }
};

exports.deleteStakeholder = async (req, res) => {
  try {
    const stakeholder = await Stakeholder.findByIdAndDelete(req.params.id);
    if (!stakeholder) {
      return res.status(404).json({ error: "Stakeholder not found" });
    }
    res.status(200).json({ message: "Stakeholder deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error?.message });
  }
};

exports.deactivateStakeholder = async (req, res) => {
  try {
    const { id } = req.params;

    // logic for deactivating
  } catch (error) {
    res.status(500).json({ error: error?.message });
  }
};
