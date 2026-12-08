# Part 5: Testing React Apps

This directory contains the **Bloglist Frontend** (`part5/bloglist-frontend`) and **Playwright E2E tests** (`part5/bloglist-e2e`), covering Exercises 5.1–5.23.

## 📝 Exercises Checklist

- [x] **Login & Blog Management Frontend (Exercises 5.1 - 5.12)** → `part5/bloglist-frontend`
  - [x] 5.1–5.4: Login form, `localStorage` session persistence, logout, notifications
  - [x] 5.5–5.12: `Togglable`, `BlogForm`, `Blog` details toggle, liking, creator-only removal, sorting by likes, ESLint
- [x] **Component Unit Tests (Exercises 5.13 - 5.16)** → `part5/bloglist-frontend/src/components/*.test.jsx`
  - [x] 5.13: Renders title & author, hides url & likes by default
  - [x] 5.14: Shows url & likes when `view` is clicked
  - [x] 5.15: Clicking `like` twice invokes handler twice
  - [x] 5.16: `BlogForm` submits exact form values
- [x] **End-to-End Tests with Playwright (Exercises 5.17 - 5.23)** → `part5/bloglist-e2e`
  - [x] 5.17–5.23: Login form, valid/invalid login, create blog, like blog, delete blog, creator-only remove button, sort order by likes

---

## 🛠️ Running & Testing

```bash
# Frontend dev, lint, build, and Vitest unit tests
cd part5/bloglist-frontend
npm install
npm run lint
npm test
npm run build

# Playwright E2E (requires Part 4 backend running with NODE_ENV=test and frontend running on port 5173)
cd part5/bloglist-e2e
npm install
npx playwright install chromium
npm test
```
