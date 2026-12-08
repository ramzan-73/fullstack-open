# Part 4: Testing Express Servers, User Administration

This directory contains the **Bloglist** backend (`part4/bloglist`) covering Exercises 4.1–4.23.

## 📝 Exercises Checklist

- [x] **Structure & List Helpers (Exercises 4.1 - 4.7)**
  - [x] 4.1–4.2: Express app structure (`app.js`, `controllers/`, `models/`, `utils/`)
  - [x] 4.3–4.7: `list_helper.js` (`dummy`, `totalLikes`, `favoriteBlog`, `mostBlogs`, `mostLikes`) + unit tests
- [x] **Blog List Tests (Exercises 4.8 - 4.14)**
  - [x] 4.8–4.12: `GET /api/blogs`, `id` transform, `POST /api/blogs`, default `likes: 0`, 400 validation
  - [x] 4.13–4.14: `DELETE /api/blogs/:id` & `PUT /api/blogs/:id`
- [x] **User Administration & Token Auth (Exercises 4.15 - 4.23)**
  - [x] 4.15–4.17: `User` model, `bcrypt` password hashing, validation, `populate` blogs & users
  - [x] 4.18–4.23: JWT `/api/login`, `tokenExtractor`, `userExtractor`, creator-only `DELETE`, auth tests

---

## 🛠️ Running & Testing

```bash
cd part4/bloglist
npm install
npm run lint
npm test
```
