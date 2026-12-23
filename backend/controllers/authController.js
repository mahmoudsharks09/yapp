const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const sendMail = require('../utils/sendMail');

const SALT_ROUNDS = 12;

// The token and the public user data that the frontend stores
const createSession = (user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  const { _id, name, username, email, bio, avatar, banner } = user;
  return { token, user: { _id, name, username, email, bio, avatar, banner } };
};

const register = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(400).jsend.fail({ message: 'Email or username is already used' });
    }

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, username, email, password: hash });

    await sendMail(email, 'Welcome to Yapp!', `Hi ${name}, your Yapp account is ready.`);
    res.status(201).jsend.success(createSession(user));
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) {
      return res.status(401).jsend.fail({ message: 'Wrong email or password' });
    }

    res.jsend.success(createSession(user));
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
