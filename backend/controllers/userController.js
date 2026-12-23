const User = require('../models/userModel');
const { saveImage, deleteImage } = require('../utils/imageStore');

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-email');
    if (!user) {
      return res.status(404).jsend.fail({ message: 'User not found' });
    }
    res.jsend.success({ user });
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

module.exports = { getProfile, updateProfile };
