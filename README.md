# Social Media Platform

My full-stack project. React in the frontend, Express + MongoDB in the backend.

## How to run

You need Node.js and MongoDB (MongoDB must be running on your computer).

**1. Backend** (first terminal)

```
cd backend
npm install
npm start
```

You should see `Connected to MongoDB` and `Server running at http://localhost:4000`.

**2. Frontend** (second terminal)

```
cd frontend
npm install
npm start
```

Then open http://localhost:3000 and create an account.
To try likes, messages and notifications, make a second account in another browser.

## Environment variables

Copy `backend/.env.example` to `backend/.env` for local development. Set `MONGODB_URI` to your MongoDB connection string and replace `JWT_SECRET` with a long random value. `FRONTEND_HOST` defaults to `http://localhost:3000`. For welcome emails, set `MAIL_USER` and `MAIL_PASS`; they can be left empty.

## Deploying to Vercel

Import this repository into Vercel and keep the repository root as the project root. The root `vercel.json` builds the React app and routes API requests to the Express serverless function.

Before deploying, add these environment variables in the Vercel project settings:

- `MONGODB_URI`: a MongoDB database reachable from Vercel
- `JWT_SECRET`: a long, unique random value
- `MAIL_USER` and `MAIL_PASS`: optional email credentials

The app's uploaded images are stored in the function's temporary `/tmp` directory on Vercel and may disappear between deployments or function instances. Use persistent object storage before relying on photo uploads in production.

## API

| Method | Route | What it does |
| --- | --- | --- |
| POST | /api/auth/register | create account |
| POST | /api/auth/login | login |
| GET | /api/users/:id | user profile |
| PUT | /api/users/profile | edit my profile |
| GET | /api/posts?page=1&limit=5&tag=react&userId=.. | posts with pagination and filter |
| GET / PUT / DELETE | /api/posts/:id | get, edit or delete a post |
| POST | /api/posts | create post |
| PUT | /api/posts/:id/like | like / unlike |
| GET / POST | /api/posts/:id/comments | comments |
| GET | /api/messages | my conversations |
| POST | /api/messages/start/:userId | open a chat |
| GET / POST | /api/messages/:id | read / send messages |
| GET | /api/notifications | my notifications |
| PUT | /api/notifications/read | read all |
| PUT | /api/notifications/:id/read | read one |
| GET | /api/search?q=.. | search users and posts |

All routes except register and login need `Authorization: Bearer <token>`.
