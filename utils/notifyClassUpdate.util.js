const Notification = require("../models/notification.model");
const Schedule = require("../models/schedule.model");
const User = require("../models/user.model");

exports.notifyClassUpdate = async (classDoc, changedFields) => {
  const schedule = await Schedule.findById(classDoc.schedule);
  if (!schedule) return;

  // All students who should receive the message
  const students = await User.find({
    programLevelCodes: { $in: schedule.programLevelCodes },
    status: "active",
    pushNotificationTokens: { $exists: true, $ne: null },
  });

  const title = `Class Update: ${schedule.course}`;
  const body = `${
    changedFields.lecture
      ? `Lecture for ${schedule.course} – new lecture: ${classDoc.lecture}. `
      : ""
  }${
    changedFields.status
      ? `${
          classDoc.status === "on"
            ? `Lecture for ${schedule.course} is on`
            : `Class ya ${schedule.course} yamwa 😂😂`
        }.`
      : ""
  }`;

  const notifications = students.map((student) => ({
    user: student._id,
    type: "class-updated",
    title,
    body,
    relatedSchedule: schedule._id,
    scheduledAt: new Date(), // send right away
  }));

  if (notifications.length) {
    await Notification.insertMany(notifications);
  }
};
