const cron = require("node-cron");
const Schedule = require("../models/schedule.model");
const Classes = require("../models/classes.model");
const { getToday } = require("../utils/getToday.util");

exports.startDailyClassGenerator = () => {
  cron.schedule("45 16 * * *", async () => {
    try {
      const today = getToday();
      const now = new Date()
      const schedules = await Schedule.find({ day: today });

      for (const schedule of schedules) {
        const exists = await Classes.findOne({
          schedule: schedule._id,
          createdAt: {
            $gte: new Date(now.setHours(0, 0, 0, 0)),
            $lt: new Date(now.setHours(23, 59, 59, 999)),
          },
        });

        if (!exists) {
          await Classes.create({
            schedule: schedule._id,
          });
        }
      }

      console.log(`Daily classes created for ${today}`);
    } catch (err) {
      console.error("Daily class generator error:", err);
    }
  });
};
