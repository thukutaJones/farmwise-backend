const Discussion = require("../models/discussion.model");

// -------------------- CREATE DISCUSSION --------------------
exports.createDiscussion = async (req, res) => {
  try {
    const { message, author } = req.body;
     let image = null;
    if (req.file) {
      image = `/uploads/discussions/${req.file.filename}`;
    }

    if (!message) {
      return res.status(400).json({ error: "Muyenera kulemba uthenga." });
    }

    const newDiscussion = await Discussion.create({ message, author, image });

    res.status(201).json({ status: "success", discussion: newDiscussion });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kupanga uthenga watsopano." });
  }
};

// -------------------- ADD REPLY --------------------
exports.addReply = async (req, res) => {
  try {
    const { discussionId } = req.params;
    const { message, author } = req.body;
     let image = null;
    if (req.file) {
      image = `/uploads/discussions/${req.file.filename}`;
    }

    if (!message) {
      return res
        .status(400)
        .json({ error: "Muyenera kulemba uthenga woyankha." });
    }

    const discussion = await Discussion.findById(discussionId);
    if (!discussion)
      return res.status(404).json({ error: "Uthenga sunapezeke." });

    discussion.replies.push({ message, author, image });
    await discussion.save();

    res.status(200).json({ status: "success", discussion });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kuwonjezera yankho." });
  }
};

// -------------------- LIKE POST --------------------
exports.likeDiscussion = async (req, res) => {
  try {
    const { discussionId } = req.params;
    const { userId } = req.body;

    const discussion = await Discussion.findById(discussionId);
    if (!discussion)
      return res.status(404).json({ error: "Uthenga sunapezeke." });

    // toggle like
    if (discussion.likes.includes(userId)) {
      discussion.likes.pull(userId);
    } else {
      discussion.likes.push(userId);
    }

    await discussion.save();
    res.status(200).json({ status: "success", likes: discussion.likes.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kusintha Like." });
  }
};

// -------------------- LIKE REPLY --------------------
exports.likeReply = async (req, res) => {
  try {
    const { discussionId, replyId } = req.params;
    const { userId } = req.body;

    const discussion = await Discussion.findById(discussionId);
    if (!discussion)
      return res.status(404).json({ error: "Uthenga sunapezeke." });

    const reply = discussion.replies.id(replyId);
    if (!reply) return res.status(404).json({ error: "Yankho silinapezeke." });

    if (reply.likes.includes(userId)) {
      reply.likes.pull(userId);
    } else {
      reply.likes.push(userId);
    }

    await discussion.save();
    res.status(200).json({ status: "success", likes: reply.likes.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kusintha Like ya yankho." });
  }
};

// -------------------- SHARE POST --------------------
exports.shareDiscussion = async (req, res) => {
  try {
    const { discussionId } = req.params;

    const discussion = await Discussion.findById(discussionId);
    if (!discussion)
      return res.status(404).json({ error: "Uthenga sunapezeke." });

    discussion.shareCount += 1;
    await discussion.save();

    res
      .status(200)
      .json({ status: "success", shareCount: discussion.shareCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kusintha Share count." });
  }
};

// -------------------- GET ALL DISCUSSIONS --------------------
exports.getAllDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
      .populate("author")
      .populate("replies.author")
      .sort({ createdAt: -1 });

    res.status(200).json({ status: "success", discussions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sindikwanitsa kupeza uthenga." });
  }
};
