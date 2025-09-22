const { getAdminAnalytics } = require("../controllers/analytics.cntroller");
const router = require("express").Router();

router.get("/admin", getAdminAnalytics);

module.exports = router;
