const Conversation = require('../models/conversationModel');
const Message = require('../models/messageModel');
const User = require('../models/userModel');
const createNotification = require('../utils/createNotification');

const USER_FIELDS = 'name username avatar';

const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ participants: req.user.id })
      .sort({ updatedAt: -1 })
      .populate('participants', USER_FIELDS);
    res.jsend.success({ conversations });
  } catch (err) {
    next(err);
  }
};

// Returns the old conversation between the two users, or creates a new one
const startConversation = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (userId === req.user.id) {
      return res.status(400).jsend.fail({ message: 'You cannot message yourself' });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).jsend.fail({ message: 'User not found' });
    }

    const participants = [req.user.id, userId];
    let conversation = await Conversation.findOne({ participants: { $all: participants } });
    if (!conversation) {
      conversation = await Conversation.create({ participants });
    }
    res.jsend.success({ conversation });
  } catch (err) {
    next(err);
  }
};

const getMessages = async (req, res, next) => {
  try {
    // Searching with the user id too, so nobody can read other people's chats
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      participants: req.user.id,
    });
    if (!conversation) {
      return res.status(404).jsend.fail({ message: 'Conversation not found' });
    }

    const messages = await Message.find({ conversation: conversation._id }).sort({ createdAt: 1 });
    res.jsend.success({ messages });
  } catch (err) {
    next(err);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      participants: req.user.id,
    });
    if (!conversation) {
      return res.status(404).jsend.fail({ message: 'Conversation not found' });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user.id,
      text: req.body.text,
    });
    conversation.lastMessage = message.text;
    await conversation.save();

    const recipient = conversation.participants.find((id) => id.toString() !== req.user.id);
    await createNotification({
      recipient,
      sender: req.user.id,
      type: 'message',
      conversation: conversation._id,
    });

    res.status(201).jsend.success({ message });
  } catch (err) {
    next(err);
  }
};

module.exports = { getConversations, startConversation, getMessages, sendMessage };
