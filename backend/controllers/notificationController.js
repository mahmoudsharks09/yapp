const Notification = require('../models/notificationModel');
const Follow = require('../models/followModel');

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ recipient: req.user.id })
      .sort({ createdAt: -1 })
      .limit(30)
      .populate('sender', 'name username avatar')
      .lean();

    // Do I already follow the people who followed me? (for the "Follow back" button)
    const follows = notifications.filter((item) => item.type === 'follow' && item.sender);
    const mine = await Follow.find({
      follower: req.user.id,
      following: { $in: follows.map((item) => item.sender._id) },
    });
    const followingIds = new Set(mine.map((follow) => follow.following.toString()));
    follows.forEach((item) => {
      item.isFollowing = followingIds.has(item.sender._id.toString());
    });

    const unreadCount = await Notification.countDocuments({
      recipient: req.user.id,
      isRead: false,
    });
    res.jsend.success({ notifications, unreadCount });
  } catch (err) {
    next(err);
  }
};

const markAsRead = async (req, res, next) => {
  try {
    await Notification.updateOne(
      { _id: req.params.id, recipient: req.user.id },
      { $set: { isRead: true } }
    );
    res.jsend.success({ message: 'Notification is read' });
  } catch (err) {
    next(err);
  }
};

const markAllAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { recipient: req.user.id, isRead: false },
      { $set: { isRead: true } }
    );
    res.jsend.success({ message: 'All notifications are read' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotifications, markAsRead, markAllAsRead };
