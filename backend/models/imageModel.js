const mongoose = require('mongoose');

// The uploaded images are saved in the database, because Vercel does not keep files
const imageSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  data: { type: Buffer, required: true },
});

module.exports = mongoose.model('Image', imageSchema);
