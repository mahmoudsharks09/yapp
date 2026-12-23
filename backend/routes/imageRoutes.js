const express = require('express');
const router = express.Router();

const imageController = require('../controllers/imageController');

// No token here, because <img src> can not send one
router.get('/:name', imageController.getImage);

module.exports = router;
