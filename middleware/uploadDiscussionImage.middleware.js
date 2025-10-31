const createMulterUpload = require("../services/createMulterUpload.service");

// Use the reusable factory for discussion images
const uploadDiscussion = createMulterUpload("uploads/discussions");

module.exports = uploadDiscussion;
