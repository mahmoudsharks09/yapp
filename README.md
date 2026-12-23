# Yapp

Full-Stack Social Media Platform.

AMIT Learning final project. Users can register, write posts, like, comment, edit their
profile, follow and mention each other, chat, search and get notifications.

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Joi, Multer, Nodemailer
- **Frontend:** React (Vite), Redux Toolkit, React Router DOM, Axios, Bootstrap

**Live site:** https://yapp-social.vercel.app

## How to run

You need Node.js and MongoDB installed. One command prepares and starts everything:

```bash
npm run diff
```

Or run each part by hand, with MongoDB already running:

**Backend** (http://localhost:3000)

```bash
cd backend
npm install
cp .env.example .env   # then write your own JWT_SECRET
npm run dev
```

**Frontend** (http://localhost:5173), in a second terminal

```bash
cd frontend
npm install
npm run dev
```

Welcome emails are optional. Create a test account on https://ethereal.email and put its
user and password in `backend/.env`. If they are empty the app works without emails.

## Deployment

The project is on Vercel as two projects, and the database is on MongoDB Atlas.

| Vercel project | Folder | Environment variables |
|---|---|---|
| Backend | `backend` | `MONGO_URL`, `JWT_SECRET`, `FRONTEND_HOST` |
| Frontend | `frontend` | `VITE_API_HOST` (the backend URL) |

Vercel does not keep uploaded files, so the images are saved in MongoDB.

## Folders

```
backend/
  index.js        starts the app and connects the routes
  config/         database connection and Multer
  models/         Mongoose schemas
  routes/         the URLs
  controllers/    the logic of every URL
  middleware/     token check, validation, logger, errors
  validation/     Joi schemas
  utils/          small helpers (mail, notification, save and delete images)

frontend/src/
  api/            Axios settings
  Redux/          store and slices
  Components/     reusable parts (Navbar, PostCard, Comments, ...)
  Pages/          one file for every page
```

## API

Every route except register and login needs `Authorization: Bearer <token>`.

| Method | URL | Description |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Login |
| GET | /api/users?q=word | Suggest users for a mention |
| GET | /api/users/:id | Get a profile and its numbers (posts, followers, following) |
| PUT | /api/users/:id/follow | Follow / unfollow (send `{ follow: true }` to only follow, used by "Follow back") |
| GET | /api/users/:id/followers | People who follow this user |
| GET | /api/users/:id/following | People this user follows |
| PUT | /api/users/me | Edit my profile (name, bio, avatar, banner, removeBanner) |
| GET | /api/posts?page=1&limit=10&user=&tag= | Get posts, with pagination and filters |
| POST | /api/posts | Create a post (content, tags, image) |
| GET | /api/posts/:id | Get one post |
| PUT | /api/posts/:id | Edit my post |
| DELETE | /api/posts/:id | Delete my post |
| PUT | /api/posts/:id/like | Like / unlike |
| GET | /api/posts/:id/comments | Get comments |
| POST | /api/posts/:id/comments | Add a comment |
| GET | /api/conversations | My conversations |
| POST | /api/conversations | Start a conversation (userId) |
| GET | /api/conversations/:id/messages | Get messages |
| POST | /api/conversations/:id/messages | Send a message |
| GET | /api/notifications | My notifications and unread count |
| PUT | /api/notifications/read | Mark all as read |
| PUT | /api/notifications/:id/read | Mark one as read |
| GET | /api/search?q=word | Search users and posts |
