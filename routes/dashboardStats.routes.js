/**
 * @swagger
 * tags:
 *   name: DashboardStats
 *   description: API endpoints for dashboard statistics
 */

/**
 * @swagger
 * /api/v1/dashboard-stats/user/{userType}/{id}:
 *   get:
 *     summary: Get dashboard statistics for a user
 *     tags: [DashboardStats]
 *     parameters:
 *       - in: path
 *         name: userType
 *         required: true
 *         schema:
 *           type: string
 *         description: Type of user (e.g., admin, stakeholder, etc.)
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: Dashboard statistics retrieved successfully
 *       400:
 *         description: Invalid parameters
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/v1/dashboard-stats/admin:
 *   get:
 *     summary: Get dashboard statistics for admin users
 *     tags: [DashboardStats]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin dashboard statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

/**
 * @swagger
 * /api/v1/dashboard-stats/stakeholder/{id}:
 *   get:
 *     summary: Get dashboard statistics for a stakeholder
 *     tags: [DashboardStats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Stakeholder ID
 *     responses:
 *       200:
 *         description: Stakeholder dashboard statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Stakeholder not found
 */
const express = require("express");
const {
  userDashboardStats,
  getStakeholderDashboardStats,
  getAdminDashboardStats,
} = require("../controllers/dashboardStats.controller");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/user/:userType/:id", userDashboardStats);
router.get(
  "/admin",
  authorize(["admin", "superAdmin"]),
  getAdminDashboardStats
);
router.get(
  "/stakeholder/:id",
  authorize(["superAdmin", "stakeholder"]),
  getStakeholderDashboardStats
);

module.exports = router;
