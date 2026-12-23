const Joi = require('joi');

const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  bio: Joi.string().trim().max(200).allow('').default(''),
  removeBanner: Joi.boolean().default(false),
});

module.exports = { updateProfileSchema };
