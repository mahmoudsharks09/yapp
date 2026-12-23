const express = require('express');
const router = express.Router();

const conversationController = require('../controllers/conversationController');
const authenticateToken = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { conversationSchema, messageSchema } = require('../validation/messageValidation');

router.use(authenticateToken);

router.get('/', conversationController.getConversations);
router.post('/', validate(conversationSchema), conversationController.startConversation);
router.get('/:id/messages', conversationController.getMessages);
router.post('/:id/messages', validate(messageSchema), conversationController.sendMessage);

module.exports = router;
