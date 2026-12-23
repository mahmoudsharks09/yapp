const express = require('express');
const router = express.Router();

const postController = require('../controllers/postController');
const authenticateToken = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const upload = require('../config/multer');
const { postSchema, commentSchema } = require('../validation/postValidation');

router.use(authenticateToken);

router.get('/', postController.getPosts);
router.post('/', upload.single('image'), validate(postSchema), postController.createPost);
router.get('/:id', postController.getPost);
router.put('/:id', validate(postSchema), postController.updatePost);
router.delete('/:id', postController.deletePost);

router.put('/:id/like', postController.toggleLike);
router.get('/:id/comments', postController.getComments);
router.post('/:id/comments', validate(commentSchema), postController.addComment);

module.exports = router;
