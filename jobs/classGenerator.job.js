const cron = require("node-cron");
const Schedule = require("../models/schedule.model");
const Classes = require("../models/classes.model");
const User = require("../models/user.model");
const Notification = require("../models/notification.model");
const { getToday } = require("../utils/getToday.util");

/**
 * Helper: create notifications for a class
 */
const createClassNotifications = async (classDoc) => {
  const schedule = await Schedule.findById(classDoc.schedule);

  if (!schedule) return;

  // Calculate the send time: 10 minutes before class
  const [startTimeStr] = schedule.time.split("-");
  const [timePart, period] = startTimeStr.trim().split(/(?=[AP]M)/);
  const [hours, minutes] = timePart.split(":").map(Number);
  let adjustedHours = hours;
  if (period === "PM" && hours !== 12) adjustedHours += 12;
  if (period === "AM" && hours === 12) adjustedHours = 0;

  const scheduledAt = new Date();
  scheduledAt.setHours(adjustedHours, minutes - 10, 0, 0); // 10 minutes before class

  // Find students in the relevant program levels
  const students = await User.find({
    programLevelCodes: { $in: schedule.programLevelCodes },
    status: "active",
    pushNotificationToken: { $exists: true, $ne: null },
  });

  const notifications = students.map((student) => ({
    user: student._id,
    type: "class-starting-soon",
    title: `Class starting soon: ${schedule.course}`,
    body: `Your class ${schedule.course} in ${schedule.classRoom} starts at ${schedule.time}`,
    relatedSchedule: schedule._id,
    isSent: false,
    scheduledAt, // ✅ when it *should* be sent
  }));

  if (notifications.length > 0) {
    await Notification.insertMany(notifications);
  }
};

/**
 * Daily class generator and notification scheduler
 */
exports.startDailyClassGenerator = () => {
  // Runs daily at 23:29 server time
  cron.schedule("08 14 * * *", async () => {
    try {
      const today = getToday();
      const now = new Date();

      const schedules = await Schedule.find({ day: today });

      for (const schedule of schedules) {
        // Check if class already exists today
        const exists = await Classes.findOne({
          schedule: schedule._id,
          createdAt: {
            $gte: new Date(now.setHours(0, 0, 0, 0)),
            $lt: new Date(now.setHours(23, 59, 59, 999)),
          },
        });

        if (!exists) {
          // Create today's class
          const classDoc = await Classes.create({ schedule: schedule._id });

          // Queue notifications for students
          await createClassNotifications(classDoc);
        }
      }

      console.log(
        `✅ Daily classes created and notifications queued for ${today}`
      );
    } catch (err) {
      console.error("❌ Daily class generator error:", err);
    }
  });
};
