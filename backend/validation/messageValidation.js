const Joi = require('joi');

const conversationSchema = Joi.object({
  userId: Joi.string().hex().length(24).required(),
});

const messageSchema = Joi.object({
  text: Joi.string().trim().max(1000).required(),
});

module.exports = { conversationSchema, messageSchema };
