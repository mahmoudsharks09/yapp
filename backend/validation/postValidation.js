const Joi = require('joi');

const postSchema = Joi.object({
  content: Joi.string().trim().max(1000).required(),
  tags: Joi.string().max(200).allow('').default(''), // "node, react"
});

const commentSchema = Joi.object({
  text: Joi.string().trim().max(500).required(),
});

const filterSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  user: Joi.string().hex().length(24).optional(),
  tag: Joi.string().lowercase().optional(),
});

module.exports = { postSchema, commentSchema, filterSchema };
