const express = require("express");
const router = express.Router();
const {
  createProgram,
  getPrograms,
  getProgramById,
  updateProgram,
  deleteProgram,
  getProgramsByInstitution,
} = require("../controllers/program.controller");

// CRUD routes
router.post("/", createProgram);
router.get("/", getPrograms);
router.get("/:id", getProgramById);
router.put("/:id", updateProgram);
router.delete("/:id", deleteProgram);

// Programs by institution
router.get("/institution/:institutionId", getProgramsByInstitution);

module.exports = router;
