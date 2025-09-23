/**
 * @swagger
 * /api/v1/analytics/admin:
 *   get:
 *     summary: Retrieve analytics data for admin users
 *     tags:
 *       - Analytics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved admin analytics data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 // Define response properties here
 *       401:
 *         description: Unauthorized - Invalid or missing authentication token
 *       403:
 *         description: Forbidden - User does not have admin privileges
 */
const { getAdminAnalytics } = require("../controllers/analytics.cntroller");
const { authorize } = require("../middleware/authMiddleware");
const router = require("express").Router();

router.get("/admin", authorize(["admin"]), getAdminAnalytics);

module.exports = router;
