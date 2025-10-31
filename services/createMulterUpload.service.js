const multer = require("multer");
const fs = require("fs");
const path = require("path");

function createMulterUpload(folder) {
  // Resolve folder path relative to the project root
  const uploadFolder = path.join(__dirname, "..", folder);

  // Ensure folder exists
  if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder, { recursive: true });

  const storage = multer.diskStorage({
    destination: uploadFolder,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, uniqueName);
    },
  });

  const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    cb(extname && mimetype ? null : new Error("Only images allowed"), extname && mimetype);
  };

  const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter,
  });

  // Normalize file URLs for returning to frontend
  upload.normalizeFileUrl = (file) => {
    if (!file) return null;
    // relative path from project root
    return `/uploads/${path.basename(folder)}/${file.filename}`;
  };

  return upload;
}

module.exports = createMulterUpload;
