# Travel Posts REST API

A simple travel-themed CRUD application built with Express.js to practice RESTful routing, server-side rendering with EJS, image uploads, and HTTP method overriding.

---

## Features

- View all travel posts
- View a single post
- Create a new post
- Edit an existing post
- Delete a post
- Upload travel images using Multer
- Dynamic routing using UUID
- Server-side rendering with EJS

---

## Tech Stack

- Node.js
- Express.js
- EJS
- Multer
- Method Override
- UUID
- HTML
- CSS

---

## RESTful Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /posts | Display all posts |
| GET | /posts/new | Create post form |
| POST | /posts | Add new post |
| GET | /posts/:id | View post details |
| GET | /posts/:id/edit | Edit post form |
| PATCH | /posts/:id | Update post |
| DELETE | /posts/:id | Delete post |

---

## Learning Outcomes

Through this project I learned:

- RESTful API design
- Express routing
- Middleware in Express
- File uploads using Multer
- UUID generation
- Method Override
- EJS templating
- CRUD operations
- Handling forms
- Serving static files

---

## Project Structure

```
project/
│
├── public/
│   ├── images/
│   └── style.css
│
├── uploads/
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── edit.ejs
│   └── show.ejs
│
├── index.js
├── package.json
└── README.md
```

---

## Installation

```bash
git clone <repository-url>

cd travel-posts-rest-api

npm install

npm start
```

Open

```
http://localhost:3000/posts
```

---

## Future Improvements

- Store data in MongoDB
- User authentication
- Search functionality
- Like and comment system
- Cloud image storage
- Responsive UI
