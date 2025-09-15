const {
  deleteInstitution,
  updateInstitution,
  getInstitutionById,
  getInstitutions,
  createInstitution,
} = require("../controllers/institution.controller");
const express = require("express");

const router = express.Router();

router.post("/", createInstitution);
router.get("/", getInstitutions);
router.get("/:id", getInstitutionById);
router.put("/:id", updateInstitution);
router.delete("/:id", deleteInstitution);

module.exports = router;
