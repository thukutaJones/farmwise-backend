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
const { authorize } = require("../middleware/authMiddleware");

// CRUD routes
router.post("/", authorize(["admin"]), createProgram);
router.get("/", getPrograms);
router.get("/:id", getProgramById);
router.put("/:id", authorize(["admin"]), updateProgram);
router.delete("/:id", authorize(["admin"]), deleteProgram);

// Programs by institution
router.get("/institution/:institutionId", getProgramsByInstitution);

module.exports = router;
