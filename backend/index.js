require('dotenv').config();

const express = require('express');
const cors = require('cors');
const jsend = require('jsend');
const { rateLimit } = require('express-rate-limit');

const connectDB = require('./config/db');
const logger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const conversationRoutes = require('./routes/conversationRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const searchRoutes = require('./routes/searchRoutes');
const imageRoutes = require('./routes/imageRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Vercel is a proxy in front of the app, this gives the rate limit the real user IP
app.set('trust proxy', 1);

// Each IP can send 100 login/register requests every 15 minutes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { status: 'fail', data: { message: 'Too many requests, try again later' } },
});

// Global middleware
app.use(cors({ origin: process.env.FRONTEND_HOST, methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(express.json());
app.use(jsend.middleware);
app.use(logger);

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/search', searchRoutes);
app.use('/uploads', imageRoutes);

// Any other URL
app.use((req, res) => {
  res.status(404).jsend.fail({ message: 'Route not found' });
});

// Must be the last middleware
app.use(errorHandler);

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing, check your .env file');
  process.exit(1);
}

connectDB();

// Vercel runs the exported app by itself, so listen only on my machine
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
