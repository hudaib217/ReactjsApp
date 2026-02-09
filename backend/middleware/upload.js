const multer = require('multer');
const path = require('path');

// Configure multer to use memory storage
const storage = multer.memoryStorage();

// File filter to accept only video files
const fileFilter = (req, file, cb) => {
  const allowedTypes = /mp4|webm|avi|mov|mkv/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = file.mimetype.startsWith('video/');

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only video files are allowed (mp4, webm, avi, mov, mkv)'));
  }
};

// Initialize upload with memory storage
const upload = multer({
  storage,
  limits: { fileSize: 100000000 }, // 100MB limit
  fileFilter
});

module.exports = upload;
