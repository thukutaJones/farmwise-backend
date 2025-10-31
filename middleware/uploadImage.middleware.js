const createMulterUpload = require("../services/createMulterUpload.service");

// Use the reusable factory for thumbnails
const upload = createMulterUpload("uploads/thumbnails");

module.exports = upload;
