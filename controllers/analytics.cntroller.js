const User = require("../models/user.model");
const Classes = require("../models/classes.model");
const Notification = require("../models/notification.model");
const Chat = require("../models/chat.model");
const Log = require("../models/logs.model");
const Institution = require("../models/institution.model");
const Schedule = require("../models/schedule.model");
const Program = require("../models/program.model");

const getInstitutionlAnalytics = async () => {
  try {
    const institutions = await Institution.find({}).lean();

    const analytics = await Promise.all(
      institutions.map(async (inst) => {
        // Users in institution
        const users = await User.find({ institution: inst._id }).lean();
        const totalUsers = users.length;
        const activeUsers = users.filter((u) =>
          u.pushNotificationTokens?.some(
            (t) =>
              t.lastActive &&
              t.lastActive >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          )
        ).length;
        const usersByRole = users.reduce((acc, u) => {
          acc[u.role] = (acc[u.role] || 0) + 1;
          return acc;
        }, {});

        // Programs under institution
        const programs = await Program.find({ institution: inst._id }).lean();
        const programsAnalytics = await Promise.all(
          programs.map(async (prog) => {
            const usersInProgram = users.filter(
              (u) => u.program.toString() === prog._id.toString()
            );
            const totalUsers = usersInProgram.length;
            const activeUsersProgram = usersInProgram.filter((u) =>
              u.pushNotificationTokens?.some(
                (t) =>
                  t.lastActive &&
                  t.lastActive >=
                    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
              )
            ).length;
            const usersByRoleProgram = usersInProgram.reduce((acc, u) => {
              acc[u.role] = (acc[u.role] || 0) + 1;
              return acc;
            }, {});

            // Schedules under this program
            const schedules = await Schedule.find({
              institution: inst._id,
              programLevelCodes: {
                $in: usersInProgram.map((u) => u.programLevel),
              },
            }).lean();

            const scheduleAnalytics = await Promise.all(
              schedules.map(async (sched) => {
                const classes = await Classes.find({
                  schedule: sched._id,
                }).lean();
                const classesByStatus = classes.reduce((acc, c) => {
                  acc[c.status] = (acc[c.status] || 0) + 1;
                  return acc;
                }, {});

                // Peak class time (most frequent time)
                const peakTime = classes.length
                  ? classes
                      .map((c) => c.createdAt.toISOString().slice(11, 16))
                      .reduce((acc, time) => {
                        acc[time] = (acc[time] || 0) + 1;
                        return acc;
                      }, {})
                  : {};

                // Notifications for users in this schedule
                const notifForSched = await Notification.find({
                  user: { $in: usersInProgram.map((u) => u._id) },
                  relatedSchedule: sched._id,
                }).lean();
                const notificationsSent = notifForSched.filter(
                  (n) => n.isSent
                ).length;
                const notificationsPending =
                  notifForSched.length - notificationsSent;

                // Chats for users in this schedule
                const totalMessages = await Chat.countDocuments({
                  user: { $in: usersInProgram.map((u) => u._id) },
                });
                const messagesBySender = await Chat.aggregate([
                  {
                    $match: { user: { $in: usersInProgram.map((u) => u._id) } },
                  },
                  { $group: { _id: "$sender", count: { $sum: 1 } } },
                ]);

                return {
                  scheduleId: sched._id,
                  scheduleName: sched.course,
                  totalClasses: classes.length,
                  classesByStatus,
                  peakClassTimes: peakTime,
                  notifications: {
                    total: notifForSched.length,
                    sent: notificationsSent,
                    pending: notificationsPending,
                  },
                  chats: { totalMessages, messagesBySender },
                };
              })
            );

            // Classes for program (all schedules)
            const allClasses = await Classes.find({
              schedule: { $in: schedules.map((s) => s._id) },
            }).lean();
            const classesByStatus = allClasses.reduce((acc, c) => {
              acc[c.status] = (acc[c.status] || 0) + 1;
              return acc;
            }, {});

            // Notifications for program
            const notifForProgram = await Notification.find({
              user: { $in: usersInProgram.map((u) => u._id) },
            }).lean();
            const notificationsSentProgram = notifForProgram.filter(
              (n) => n.isSent
            ).length;
            const notificationsPendingProgram =
              notifForProgram.length - notificationsSentProgram;

            // Chats for program
            const totalMessagesProgram = await Chat.countDocuments({
              user: { $in: usersInProgram.map((u) => u._id) },
            });
            const messagesBySenderProgram = await Chat.aggregate([
              { $match: { user: { $in: usersInProgram.map((u) => u._id) } } },
              { $group: { _id: "$sender", count: { $sum: 1 } } },
            ]);

            return {
              programId: prog._id,
              programName: prog.name,
              totalUsers,
              activeUsers: activeUsersProgram,
              usersByRole: usersByRoleProgram,
              totalClasses: allClasses.length,
              classesByStatus,
              schedulesCount: schedules.length,
              schedules: scheduleAnalytics,
              notifications: {
                total: notifForProgram.length,
                sent: notificationsSentProgram,
                pending: notificationsPendingProgram,
              },
              chats: {
                totalMessages: totalMessagesProgram,
                messagesBySender: messagesBySenderProgram,
              },
            };
          })
        );

        // Classes today in institution
        const schedulesIds = await Schedule.find({
          institution: inst._id,
        }).distinct("_id");
        const classesToday = await Classes.countDocuments({
          schedule: { $in: schedulesIds },
          createdAt: {
            $gte: new Date().setHours(0, 0, 0, 0),
            $lt: new Date().setHours(23, 59, 59, 999),
          },
        });

        // Notifications for institution
        const notifications = await Notification.find({
          user: { $in: users.map((u) => u._id) },
        }).lean();
        const notificationsSent = notifications.filter((n) => n.isSent).length;
        const notificationsPending = notifications.length - notificationsSent;

        // Chats for institution
        const totalMessages = await Chat.countDocuments({
          user: { $in: users.map((u) => u._id) },
        });
        const messagesBySender = await Chat.aggregate([
          { $match: { user: { $in: users.map((u) => u._id) } } },
          { $group: { _id: "$sender", count: { $sum: 1 } } },
        ]);

        // Logs
        const errorLogsLast7d = await Log.countDocuments({
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
          level: "error",
          "meta.institution": inst._id, // optional
        });

        return {
          institutionId: inst._id,
          institutionName: inst.name,
          totalUsers,
          activeUsers,
          usersByRole,
          programs: programsAnalytics,
          classesToday,
          notifications: {
            total: notifications.length,
            sent: notificationsSent,
            pending: notificationsPending,
          },
          chats: { totalMessages, messagesBySender },
          errorLogsLast7d,
        };
      })
    );

    return analytics;
  } catch (err) {
    console.error("Full analytics error:", err);
  }
};

exports.getAdminAnalytics = async (req, res) => {
  try {
    // === User stats ===
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({
      "pushNotificationTokens.lastActive": {
        $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // active last 30 days
      },
    });
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().setDate(1)) },
    });
    const usersByRole = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    // === Users grouped by institution ===
    const usersByInstitution = await User.aggregate([
      {
        $lookup: {
          from: "institutions",
          localField: "institution",
          foreignField: "_id",
          as: "institutionInfo",
        },
      },
      {
        $unwind: { path: "$institutionInfo", preserveNullAndEmptyArrays: true },
      },
      {
        $group: {
          _id: "$institutionInfo._id",
          code: { $first: "$institutionInfo.code" },
          name: { $first: "$institutionInfo.name" },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // === User trend (last 7 days) ===
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // include today

    const userTrendRaw = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // fill missing days with 0
    const trendMap = {};
    userTrendRaw.forEach((d) => (trendMap[d._id] = d.count));

    const userTrend = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const dateStr = d.toISOString().split("T")[0];
      userTrend.push({
        date: dateStr,
        count: trendMap[dateStr] || 0,
      });
    }

    // === Institution / Program stats ===
    const institutionsCount = await Institution.countDocuments();
    const schedulesCount = await Schedule.countDocuments();

    // === Class stats ===
    const classesToday = await Classes.countDocuments({
      createdAt: {
        $gte: new Date().setHours(0, 0, 0, 0),
        $lt: new Date().setHours(23, 59, 59, 999),
      },
    });
    const classStatus = await Classes.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // === Notification performance ===
    const notificationsScheduled = await Notification.countDocuments();
    const notificationsSent = await Notification.countDocuments({
      isSent: true,
    });
    const notificationsPending = await Notification.countDocuments({
      isSent: false,
    });

    // === Chat engagement ===
    const totalMessages = await Chat.countDocuments();
    const messagesBySender = await Chat.aggregate([
      { $group: { _id: "$sender", count: { $sum: 1 } } },
    ]);

    // === System logs ===
    const errorLogsLast7d = await Log.countDocuments({
      level: "error",
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    // === Institution-specific analytics ===
    const institutionAnalytics = await getInstitutionlAnalytics();

    res.json({
      users: {
        total: totalUsers,
        activeLast30d: activeUsers,
        newThisMonth: newUsersThisMonth,
        byRole: usersByRole,
        byInstitution: usersByInstitution,
        trend: userTrend, // ✅ added here
      },
      institutions: {
        total: institutionsCount,
        schedules: schedulesCount,
      },
      classes: {
        today: classesToday,
        byStatus: classStatus,
      },
      notifications: {
        total: notificationsScheduled,
        sent: notificationsSent,
        pending: notificationsPending,
      },
      chat: {
        totalMessages,
        bySender: messagesBySender,
      },
      system: {
        errorLogsLast7d,
      },
      institutionAnalytics,
    });
  } catch (err) {
    console.error("Analytics error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

