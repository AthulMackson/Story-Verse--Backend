# StoryVerse Backend

## Overview

StoryVerse Backend is a scalable RESTful API system built using Node.js, Express.js, and MongoDB for a social story publishing platform. The backend powers authentication, story publishing, likes, comments, replies, user profiles, and social follow systems similar to modern social media applications.

---

# Tech Stack

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* dotenv
* CORS

---

# Features

## Authentication

* User registration
* User login
* JWT-based authentication
* Protected routes
* Password hashing using bcrypt

## User Profile System

* Get logged-in user profile
* Update username
* Update profile image
* Bio support
* Followers and following system
* Toggle follow/unfollow functionality

## Story System

* Create story
* Get all stories
* Get single story
* Update story
* Delete story
* Get logged-in user stories

## Social Features

* Like/unlike stories
* Comment on stories
* Nested replies system
* Followers/following relationships

## API Architecture

* RESTful API design
* Centralized controllers
* Middleware-based authentication
* Structured JSON responses
* MongoDB relational schema design

---

# API Endpoints

## Authentication Routes

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

---

## User Routes

### Get Logged-in User Profile

```http
GET /api/users/me
```

### Update Username

```http
PUT /api/users/update-username
```

### Update Profile Image

```http
PUT /api/users/profile-image
```

### Follow / Unfollow User

```http
POST /api/users/:id/follow
```

---

## Story Routes

### Create Story

```http
POST /api/stories
```

### Get All Stories

```http
GET /api/stories
```

### Get Single Story

```http
GET /api/stories/:id
```

### Update Story

```http
PUT /api/stories/:id
```

### Delete Story

```http
DELETE /api/stories/:id
```

### Get Logged-in User Stories

```http
GET /api/stories/my
```

---

## Like & Comment Routes

### Toggle Story Like

```http
POST /api/stories/:id/like
```

### Add Comment

```http
POST /api/stories/:id/comment
```

### Like Comment

```http
POST /api/comments/:id/like
```

### Reply to Comment

```http
POST /api/comments/:id/reply
```

---

# Project Structure

```bash
story-platform-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authControllers.js
│   ├── storyController.js
│   └── userController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Story.js
│
├── routes/
│   ├── authRoutes.js
│   ├── storyRoutes.js
│   └── userRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/AthulMackson/Story-Verse--Backend.git
```

---

## 2. Open Project

```bash
cd Story-Verse--Backend
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Create Environment Variables

Create a `.env` file in the root folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## 5. Run Server

```bash
npm run dev
```

Server runs on:

```bash
http://localhost:5000
```

---

# Authentication Header

Protected routes require JWT token.

```http
Authorization: Bearer <token>
```

---

# Future Improvements

* Real-time chat system
* Notifications
* Story bookmarks
* Image uploads with Cloudinary
* Story categories and tags
* Admin dashboard
* Realtime messaging with Socket.IO
* Pagination and infinite scroll
* Deployment support

---

# Author

Athul Mackson

GitHub:
[https://github.com/AthulMackson](https://github.com/AthulMackson)
