const errorHandler = (err, req, res, next) => {
  // Wrong id in the URL, or a problem with the uploaded file
  if (err.name === 'CastError') {
    return res.status(400).jsend.fail({ message: 'Invalid id' });
  }
  if (err.name === 'MulterError') {
    const isTooBig = err.code === 'LIMIT_FILE_SIZE';
    return res.status(400).jsend.fail({ message: isTooBig ? 'The image must be smaller than 4 MB' : err.message });
  }
  // Errors that already know their status (wrong file type, broken JSON)
  const statusCode = err.statusCode || 500;
  if (statusCode < 500) {
    return res.status(statusCode).jsend.fail({ message: err.message });
  }

  console.error(err.stack);
  res.status(500).jsend.error('Something went wrong');
};

module.exports = errorHandler;
