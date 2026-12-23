const Post = require('../models/postModel');
const Comment = require('../models/commentModel');
const Notification = require('../models/notificationModel');
const createNotification = require('../utils/createNotification');
const { saveImage, deleteImage } = require('../utils/imageStore');
const { findMentions, notifyMentions } = require('../utils/mentions');
const { filterSchema } = require('../validation/postValidation');

// The writer, and the usernames of the mentioned people
const PEOPLE = [
  { path: 'user', select: 'name username avatar' },
  { path: 'mentions', select: 'username' },
];

// "Node, #React" => ["node", "react"]
const parseTags = (tags) =>
  tags
    .split(',')
    .map((tag) => tag.trim().replace('#', '').toLowerCase())
    .filter((tag) => tag !== '');

// GET /api/posts?page=1&limit=10&user=<id>&tag=node
const getPosts = async (req, res, next) => {
  try {
    const { error, value } = filterSchema.validate(req.query);
    if (error) {
      return res.status(400).jsend.fail({ message: error.message });
    }

    const { page, limit, user, tag } = value;
    const filter = {};
    if (user) filter.user = user;
    if (tag) filter.tags = tag;

    const posts = await Post.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate(PEOPLE);
    const total = await Post.countDocuments(filter);

    res.jsend.success({ posts, page, pages: Math.ceil(total / limit), total });
  } catch (err) {
    next(err);
  }
};

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(PEOPLE);
    if (!post) {
      return res.status(404).jsend.fail({ message: 'Post not found' });
    }
    res.jsend.success({ post });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const mentions = await findMentions(req.body.content);
    const post = await Post.create({
      user: req.user.id,
      content: req.body.content,
      mentions,
      tags: parseTags(req.body.tags),
      image: req.file ? await saveImage(req.file, req.user.id) : '',
    });
    await notifyMentions({ mentions, sender: req.user.id, post: post._id });
    await post.populate(PEOPLE);
    res.status(201).jsend.success({ post });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).jsend.fail({ message: 'Post not found' });
    }
    if (post.user.toString() !== req.user.id) {
      return res.status(403).jsend.fail({ message: 'You can only edit your own posts' });
    }

    const oldMentions = [...post.mentions];
    const mentions = await findMentions(req.body.content);
    post.content = req.body.content;
    post.mentions = mentions;
    post.tags = parseTags(req.body.tags);
    await post.save();
    await notifyMentions({ mentions, sender: req.user.id, post: post._id, skip: oldMentions });
    await post.populate(PEOPLE);
    res.jsend.success({ post });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).jsend.fail({ message: 'Post not found' });
    }
    if (post.user.toString() !== req.user.id) {
      return res.status(403).jsend.fail({ message: 'You can only delete your own posts' });
    }

    await Post.deleteOne({ _id: post._id });
    await Comment.deleteMany({ post: post._id });
    await Notification.deleteMany({ post: post._id });
    await deleteImage(post.image);
    res.jsend.success({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};

// Like the post, or remove the like if it is already there
const toggleLike = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).jsend.fail({ message: 'Post not found' });
    }

    const isLiked = post.likes.some((id) => id.toString() === userId);
    if (isLiked) {
      await Post.updateOne({ _id: post._id }, { $pull: { likes: userId } });
      await Notification.deleteOne({ type: 'like', post: post._id, sender: userId });
    } else {
      await Post.updateOne({ _id: post._id }, { $addToSet: { likes: userId } });
      await createNotification({
        recipient: post.user,
        sender: userId,
        type: 'like',
        post: post._id,
      });
    }

    res.jsend.success({ liked: !isLiked });
  } catch (err) {
    next(err);
  }
};

const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .sort({ createdAt: 1 })
      .populate(PEOPLE);
    res.jsend.success({ comments });
  } catch (err) {
    next(err);
  }
};

const addComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).jsend.fail({ message: 'Post not found' });
    }

    const mentions = await findMentions(req.body.text);
    const comment = await Comment.create({
      post: post._id,
      user: req.user.id,
      text: req.body.text,
      mentions,
    });
    await Post.updateOne({ _id: post._id }, { $inc: { commentsCount: 1 } });
    await createNotification({
      recipient: post.user,
      sender: req.user.id,
      type: 'comment',
      post: post._id,
    });
    // The owner of the post already got the comment notification
    await notifyMentions({ mentions, sender: req.user.id, post: post._id, skip: [post.user] });

    await comment.populate(PEOPLE);
    res.status(201).jsend.success({ comment });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  getComments,
  addComment,
};
