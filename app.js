const express = require("express");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit");
const cors = require("cors");
const path = require("path");
const { swaggerUi, swaggerSpec } = require("./swagger");
const logMiddleware = require("./middleware/logger.middleware");
require("dotenv").config();

const app = express();

// routes
const defaultRoutes = require("./routes/default.routes");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const stakeholderRoutes = require("./routes/stakeholder.routes");
const reportRoutes = require("./routes/report.routes");
const caseRoutes = require("./routes/case.routes");
const dashboardStatsRoutes = require("./routes/dashboardStats.routes");

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(helmet());
app.set("trust proxy", 1);
app.use(logMiddleware);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use((req, res, next) => {
  res.setHeader(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, proxy-revalidate"
  );
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  res.setHeader("Surrogate-Control", "no-store");
  next();
});
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
console.log("Static uploads path:", path.join(__dirname, "uploads"));

//rate limiting
const limiter = ratelimit({
  max: 100,
  windoMs: 60 * 60 * 1000,
  message: "Server is busy please try again later!!!!",
});

process.removeAllListeners("warning");

//ROUTES
app.use("/api", limiter);
app.use("/", defaultRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/stakeholder", stakeholderRoutes);
app.use("/api/v1/report", reportRoutes);
app.use("/api/v1/case", caseRoutes);
app.use("/api/v1/dashboard-stats", dashboardStatsRoutes);

module.exports = app;
