const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 50 },
    username: { type: String, required: true, unique: true, lowercase: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false }, // hashed, hidden by default
    bio: { type: String, default: '', maxlength: 200 },
    avatar: { type: String, default: '' },
    banner: { type: String, default: '' }, // the wide image behind the avatar
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
