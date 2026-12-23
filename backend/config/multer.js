const multer = require('multer');

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

// Keep the file in memory (req.file.buffer), then utils/imageStore.js saves it
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    return cb(null, true);
  }
  const error = new Error('Only images are allowed');
  error.statusCode = 400;
  cb(error);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 4 * 1024 * 1024 } });

module.exports = upload;
