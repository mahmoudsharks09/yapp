const User = require('../models/userModel');
const Post = require('../models/postModel');

// GET /api/search?q=word
const search = async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim().replace('#', '');
    if (!q) {
      return res.status(400).jsend.fail({ message: 'Write something to search for' });
    }

    // Escape special characters so they are searched as normal text
    const safeText = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = { $regex: safeText, $options: 'i' };

    const users = await User.find({ $or: [{ name: match }, { username: match }] })
      .select('name username avatar')
      .limit(20);
    const posts = await Post.find({ $or: [{ content: match }, { tags: match }] })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('user', 'name username avatar');

    res.jsend.success({ users, posts });
  } catch (err) {
    next(err);
  }
};

module.exports = { search };
