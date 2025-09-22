const {
  deleteInstitution,
  updateInstitution,
  getInstitutionById,
  getInstitutions,
  createInstitution,
} = require("../controllers/institution.controller");
const express = require("express");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["admin"]), createInstitution);
router.get("/", getInstitutions);
router.get("/:id", getInstitutionById);
router.put("/:id", authorize(["admin"]), updateInstitution);
router.delete("/:id", authorize(["admin"]), deleteInstitution);

module.exports = router;
