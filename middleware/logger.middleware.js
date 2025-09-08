const { createLogger, transports, format } = require("winston");
const Log = require("../models/logs.model");

const logger = createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    new transports.File({ filename: "logs/app.log" }),
    new transports.Console(),
  ],
});

const logMiddleware = (req, res, next) => {
  res.on("finish", async () => {
    const user = req?.user || {};
    const logData = {
      level: "info",
      message: "HTTP Request",
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      ip: req.ip,
      endpoint: req.originalUrl,
      meta: {
        userAgent: req.headers["user-agent"] || null,
        userId: user?._id || "unknown",
        email: user?.email || req?.body?.email || null,
        role: user?.role || req?.body?.role || null,
      },
      timestamp: new Date(),
    };

    logger.info(logData);

    try {
      await Log.create(logData);
    } catch (error) {
      console.error("Failed to save log to DB:", error?.message);
    }
  });

  next();
};

module.exports = logMiddleware;
