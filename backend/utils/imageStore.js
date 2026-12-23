const Image = require('../models/imageModel');

// Save the file that Multer read, and return its URL like "/uploads/name.png"
const saveImage = async (file, userId) => {
  // The extension comes from the checked type, not from the user's file name
  const extension = file.mimetype.split('/')[1];
  const name = `${userId}-${Date.now()}.${extension}`;
  await Image.create({ name, type: file.mimetype, data: file.buffer });
  return `/uploads/${name}`;
};

const deleteImage = async (imageUrl) => {
  if (!imageUrl) return;
  await Image.deleteOne({ name: imageUrl.replace('/uploads/', '') });
};

module.exports = { saveImage, deleteImage };
