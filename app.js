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
const scheduleRoutes = require("./routes/schedule.route");
const institutionRoutes = require("./routes/institution.routes");
const programRoutes = require("./routes/program.route");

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
// app.use((req, res, next) => {
//   res.status(404).json({
//     status: "fail",
//     error: `Route not found`,
//   });
// });
// app.use((err, req, res, next) => {
//   console.log(err);
//   res.status(err.statusCode || 500).json({
//     status: "error",
//     error: err.message || "Internal Server Error",
//   });
// });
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
app.use("/api/v1/schedule", scheduleRoutes);
app.use("/api/v1/institution", institutionRoutes);
app.use("/api/v1/program", programRoutes);

module.exports = app;
