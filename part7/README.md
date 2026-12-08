# Part 7: React Router, Custom Hooks, Styling

This directory covers **Part 7** (Exercises 7.1–7.21):

## 📝 Exercises Checklist

- [x] **Routed Anecdotes & `useField` Hook (Exercises 7.1 - 7.6)** → `part7/routed-anecdotes`
  - [x] 7.1–7.3: React Router (`Menu`, `AnecdoteList`, `Anecdote` detail route, `CreateNew` redirect + notification)
  - [x] 7.4–7.6: `useField` custom hook with clean `reset` handling (no DOM prop warning)
- [x] **Country Hook (Exercise 7.7)** → `part7/country-hook`
  - [x] `useCountry` custom hook fetching from REST Countries API
- [x] **Ultimate Hooks (Exercise 7.8)** → `part7/ultimate-hooks`
  - [x] `useResource` generic REST resource hook for `notes` and `persons`
- [x] **Extended Bloglist App (Exercises 7.9 - 7.21)** → `part7/bloglist-extended`
  - [x] 7.9–7.13: Redux Toolkit state for notifications, blogs, current user, and users
  - [x] 7.14–7.19: Navigation bar, `/users`, `/users/:id`, `/blogs/:id`, and blog comments (`POST /api/blogs/:id/comments`)
  - [x] 7.20–7.21: Styled cards, navbar, tables, and forms (`src/index.css`)

---

## 🛠️ Running & Testing

```bash
cd part7/bloglist-extended   # or routed-anecdotes / country-hook / ultimate-hooks
npm install
npm run lint
npm test                     # bloglist-extended Vitest suite
npm run build
```
