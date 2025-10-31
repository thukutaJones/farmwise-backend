const User = require("../models/user.model");
const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const Chat = require("../models/chat.model");
const Discussion = require("../models/discussion.model");
const Notification = require("../models/notification.model");
const Category = require("../models/category.model");
const Log = require("../models/logs.model");

exports.getAdminAnalytics = async (req, res) => {
  try {
    // === User stats ===
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({
      "pushNotificationTokens.lastActive": {
        $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // active in last 30 days
      },
    });
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().setDate(1)) },
    });
    const usersByRole = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    // === Courses ===
    const totalCourses = await Course.countDocuments();
    const publishedCourses = await Course.countDocuments({ isPulished: true });
    const unpublishedCourses = await Course.countDocuments({
      isPulished: false,
    });
    const coursesByCategory = await Course.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "categoryInfo",
        },
      },
      { $unwind: "$categoryInfo" },
      {
        $group: {
          _id: "$categoryInfo._id",
          name: { $first: "$categoryInfo.name" },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // === Lessons ===
    const totalLessons = await Lesson.countDocuments();
    const averageLessonsPerCourse =
      totalCourses > 0
        ? parseFloat((totalLessons / totalCourses).toFixed(1))
        : 0;

    // === Discussions ===
    const totalDiscussions = await Discussion.countDocuments();
    const totalReplies = await Discussion.aggregate([
      { $unwind: { path: "$replies", preserveNullAndEmptyArrays: false } },
      { $count: "total" },
    ]);
    const repliesCount = totalReplies[0]?.total || 0;

    // === Chats ===
    const totalMessages = await Chat.countDocuments();
    const messagesBySender = await Chat.aggregate([
      { $group: { _id: "$sender", count: { $sum: 1 } } },
    ]);

    // === Notifications ===
    const notificationsTotal = await Notification.countDocuments();
    const notificationsSent = await Notification.countDocuments({
      isSent: true,
    });
    const notificationsPending = await Notification.countDocuments({
      isSent: false,
    });

    // === Logs ===
    const errorLogsLast7d = await Log.countDocuments({
      level: "error",
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    // === Categories ===
    const totalCategories = await Category.countDocuments();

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

    // === Response ===
    res.json({
      users: {
        total: totalUsers,
        activeLast30d: activeUsers,
        newThisMonth: newUsersThisMonth,
        byRole: usersByRole,
        trend: userTrend,
      },
      courses: {
        total: totalCourses,
        published: publishedCourses,
        unpublished: unpublishedCourses,
        byCategory: coursesByCategory,
        lessons: {
          total: totalLessons,
          avgPerCourse: averageLessonsPerCourse,
        },
      },
      discussions: {
        total: totalDiscussions,
        replies: repliesCount,
      },
      chat: {
        totalMessages,
        bySender: messagesBySender,
      },
      notifications: {
        total: notificationsTotal,
        sent: notificationsSent,
        pending: notificationsPending,
      },
      categories: {
        total: totalCategories,
      },
      system: {
        errorLogsLast7d,
      },
    });
  } catch (err) {
    console.error("Analytics error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
