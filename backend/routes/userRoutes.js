const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const upload = require('../config/multer');
const { updateProfileSchema } = require('../validation/userValidation');

router.use(authenticateToken); // all the routes below need a token

const profileImages = upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'banner', maxCount: 1 },
]);

router.put('/me', profileImages, validate(updateProfileSchema), userController.updateProfile);
router.get('/:id', userController.getProfile);

module.exports = router;
