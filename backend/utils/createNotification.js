const Notification = require('../models/notificationModel');

const createNotification = async ({ recipient, sender, type, post, conversation }) => {
  // No notification when the user interacts with their own post
  if (recipient.toString() === sender.toString()) return;
  await Notification.create({ recipient, sender, type, post, conversation });
};

module.exports = createNotification;
