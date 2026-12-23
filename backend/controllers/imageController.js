const Image = require('../models/imageModel');

// GET /uploads/:name
const getImage = async (req, res, next) => {
  try {
    const image = await Image.findOne({ name: req.params.name });
    if (!image) {
      return res.status(404).jsend.fail({ message: 'Image not found' });
    }
    res.set('Cache-Control', 'public, max-age=31536000');
    res.type(image.type).send(image.data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getImage };
