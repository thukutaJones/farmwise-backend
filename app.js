const express = require("express");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit");
const cors = require("cors");
const path = require("path");
const { swaggerUi, swaggerSpec } = require("./swagger");
const logMiddleware = require("./middleware/logger.middleware");
require("dotenv").config();

const app = express();

// ==== CORS ====
app.use(
  cors({
    origin: "*", // frontend origin
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "Range"], // allow Range for video streaming
    exposedHeaders: ["Content-Range", "Accept-Ranges"], // expose headers for video
    credentials: true,
  })
);

// ==== Helmet (disable crossOriginEmbedderPolicy for video) ====
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
  })
);

// JSON + logging
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.set("trust proxy", 1);
app.use(logMiddleware);

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Disable caching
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

// ==== Static uploads (for video serving) ====
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
console.log("Static uploads path:", path.join(__dirname, "uploads"));

// Rate limiting
const limiter = ratelimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Server is busy please try again later!!!!",
});
// app.use("/api", limiter);

// ROUTES
const defaultRoutes = require("./routes/default.routes");
const authRoutes = require("./routes/auth.routes");
const categoryRoutes = require("./routes/category.routes");
const notificationRoutes = require("./routes/notification.route");
const courseRoutes = require("./routes/cuorse.routes");
const lessonRoutes = require("./routes/lesson.route");
const chatRoutes = require("./routes/chat.routes");
const discussionRoutes = require("./routes/discussions.route");
const userRoutes = require("./routes/user.routes");
const analyticsRoutes = require("./routes/analytics.route");

app.use("/", defaultRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/notification", notificationRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/lesson", lessonRoutes);
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/discussion", discussionRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/analytics", analyticsRoutes);

module.exports = app;
