const express = require("express");
const router = express.Router();
const { authorize } = require("../middleware/authMiddleware");
const uploadDiscussion = require("../middleware/uploadDiscussionImage.middleware");

const {
  createDiscussion,
  addReply,
  likeDiscussion,
  likeReply,
  shareDiscussion,
  getAllDiscussions,
} = require("../controllers/discussions.controller");

// -------------------- GET ALL DISCUSSIONS --------------------
router.get(
  "/",
  authorize(["admin", "farmer", "instructor"]),
  getAllDiscussions
);

// -------------------- CREATE DISCUSSION --------------------
// Optional image upload
router.post(
  "/",
  authorize(["admin", "farmer", "instructor"]),
  uploadDiscussion.single("image"),
  createDiscussion
);

// -------------------- ADD REPLY --------------------
// Optional image upload
router.post(
  "/:discussionId/reply",
  authorize(["admin", "farmer", "instructor"]),
  uploadDiscussion.single("image"),
  addReply
);

// -------------------- LIKE DISCUSSION --------------------
router.post(
  "/:discussionId/like",
  authorize(["admin", "farmer", "instructor"]),
  likeDiscussion
);

// -------------------- LIKE REPLY --------------------
router.post(
  "/:discussionId/reply/:replyId/like",
  authorize(["admin", "farmer", "instructor"]),
  likeReply
);

// -------------------- SHARE DISCUSSION --------------------
router.post(
  "/:discussionId/share",
  authorize(["admin", "farmer", "instructor"]),
  shareDiscussion
);

module.exports = router;
