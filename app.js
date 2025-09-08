const express = require("express");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit");
const cors = require("cors");
const path = require("path");
const logMiddleware = require("./middleware/logger.middleware");
require("dotenv").config();

const app = express();

// routes
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const stakeholderRoutes = require("./routes/stakeholder.routes");
const reportRoutes = require("./routes/report.model");
const caseRoutes = require("./routes/case.routes");

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(helmet());
app.set("trust proxy", 1);
app.use(logMiddleware);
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
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/stakeholder", stakeholderRoutes);
app.use("/api/v1/report", reportRoutes);
app.use("/api/v1/case", caseRoutes);

module.exports = app;
