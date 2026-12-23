const User = require('../models/userModel');
const Post = require('../models/postModel');
const Follow = require('../models/followModel');
const Notification = require('../models/notificationModel');
const createNotification = require('../utils/createNotification');
const escapeRegex = require('../utils/escapeRegex');
const { saveImage, deleteImage } = require('../utils/imageStore');

const USER_FIELDS = 'name username avatar';

// GET /api/users?q=sa  (the suggestions while writing a mention)
const suggestUsers = async (req, res, next) => {
  try {
    const q = escapeRegex(String(req.query.q || '').trim());
    if (!q) return res.jsend.success({ users: [] });

    // The username, or any word of the name, starts with q
    const users = await User.find({
      $or: [
        { username: { $regex: `^${q}`, $options: 'i' } },
        { name: { $regex: `(^|\\s)${q}`, $options: 'i' } },
      ],
    })
      .select(USER_FIELDS)
      .limit(5);
    res.jsend.success({ users });
  } catch (err) {
    next(err);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-email');
    if (!user) {
      return res.status(404).jsend.fail({ message: 'User not found' });
    }

    const [posts, followers, following, follow] = await Promise.all([
      Post.countDocuments({ user: user._id }),
      Follow.countDocuments({ following: user._id }),
      Follow.countDocuments({ follower: user._id }),
      Follow.exists({ follower: req.user.id, following: user._id }),
    ]);
    res.jsend.success({ user, stats: { posts, followers, following, isFollowing: !!follow } });
  } catch (err) {
    next(err);
  }
};

// Follow the user, or unfollow if I already follow them.
// "Follow back" sends { follow: true }, so it never unfollows by mistake
const toggleFollow = async (req, res, next) => {
  try {
    const follower = req.user.id;
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).jsend.fail({ message: 'User not found' });
    }
    if (user._id.toString() === follower) {
      return res.status(400).jsend.fail({ message: 'You cannot follow yourself' });
    }

    const pair = { follower, following: user._id };
    const keep = req.body?.follow === true && (await Follow.exists(pair));
    const { deletedCount } = keep ? { deletedCount: 0 } : await Follow.deleteOne(pair);
    if (deletedCount) {
      await Notification.deleteOne({ type: 'follow', recipient: user._id, sender: follower });
    } else if (!keep) {
      await Follow.create(pair);
      await createNotification({ recipient: user._id, sender: follower, type: 'follow' });
    }

    const followers = await Follow.countDocuments({ following: user._id });
    res.jsend.success({ isFollowing: !deletedCount, followers });
  } catch (err) {
    next(err);
  }
};

// The people who follow this user
const getFollowers = async (req, res, next) => {
  try {
    const follows = await Follow.find({ following: req.params.id })
      .sort({ createdAt: -1 })
      .populate('follower', USER_FIELDS);
    res.jsend.success({ users: follows.map((follow) => follow.follower) });
  } catch (err) {
    next(err);
  }
};

// The people this user follows
const getFollowing = async (req, res, next) => {
  try {
    const follows = await Follow.find({ follower: req.params.id })
      .sort({ createdAt: -1 })
      .populate('following', USER_FIELDS);
    res.jsend.success({ users: follows.map((follow) => follow.following) });
  } catch (err) {
    next(err);
  }
};

// The id comes from the token, so a user can only edit their own profile
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).jsend.fail({ message: 'User not found' });
    }

    user.name = req.body.name;
    user.bio = req.body.bio;
    if (req.body.removeBanner) {
      await deleteImage(user.banner);
      user.banner = '';
    }
    // req.files is missing when the request has no images
    for (const field of ['avatar', 'banner']) {
      const file = req.files?.[field]?.[0];
      if (!file) continue;
      await deleteImage(user[field]);
      user[field] = await saveImage(file, req.user.id);
    }
    await user.save();

    res.jsend.success({ user });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  suggestUsers,
  getProfile,
  updateProfile,
  toggleFollow,
  getFollowers,
  getFollowing,
};
