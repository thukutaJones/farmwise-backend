const { getAdminAnalytics } = require("../controllers/analytics.cntroller");
const { authorize } = require("../middleware/authMiddleware");
const router = require("express").Router();

router.get("/admin", authorize(["admin"]), getAdminAnalytics);

module.exports = router;
