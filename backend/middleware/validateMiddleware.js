// Takes a Joi schema and returns a middleware that checks req.body
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body || {}, { abortEarly: false });

  if (error) {
    return res.status(400).jsend.fail({
      message: 'Validation error',
      details: error.details.map((e) => e.message),
    });
  }

  req.body = value;
  next();
};

module.exports = validate;
