const User = require('../models/userModel');
const createNotification = require('./createNotification');

// "@sara" at the start or after a space or a symbol, but not the "@gmail" of an email
const MENTION = /(^|[^\p{L}\p{N}_@.])@([a-z0-9]{3,30})(?![a-z0-9_])/giu;

// "Hi @Sara and @nobody" => the ids of the users that really exist
const findMentions = async (text) => {
  const usernames = [...text.matchAll(MENTION)].map((match) => match[2].toLowerCase());
  if (usernames.length === 0) return [];
  const users = await User.find({ username: { $in: usernames } }).select('_id');
  return users.map((user) => user._id);
};

// skip: ids that already know about it
const notifyMentions = async ({ mentions, sender, post, skip = [] }) => {
  const skipped = skip.map(String);
  for (const recipient of mentions) {
    if (skipped.includes(recipient.toString())) continue;
    await createNotification({ recipient, sender, type: 'mention', post });
  }
};

module.exports = { findMentions, notifyMentions };
