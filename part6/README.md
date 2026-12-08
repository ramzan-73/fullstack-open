# Part 6: Advanced State Management

This directory covers **Part 6** (Exercises 6.1–6.24):

## 📝 Exercises Checklist

- [x] **Unicafe Redux (Exercises 6.1 - 6.2)** → `part6/unicafe-redux`
  - [x] 6.1–6.2: Immutable Redux reducer (`GOOD`, `OK`, `BAD`, `ZERO`), `deep-freeze` Vitest unit tests, store-connected UI
- [x] **Redux Anecdotes (Exercises 6.3 - 6.19)** → `part6/redux-anecdotes`
  - [x] 6.3–6.13: Redux Toolkit (`createSlice`), `Filter`, `AnecdoteForm`, `AnecdoteList`, `Notification`
  - [x] 6.14–6.19: `json-server` backend sync with async thunks and timed notifications
- [x] **Query Anecdotes (Exercises 6.20 - 6.24)** → `part6/query-anecdotes`
  - [x] 6.20–6.24: React Query (`useQuery`, `useMutation`), `useReducer` notification context, server-side length validation error notifications

---

## 🛠️ Running & Testing

```bash
cd part6/unicafe-redux   # or redux-anecdotes / query-anecdotes
npm install
npm run lint
npm test                 # unicafe-redux & redux-anecdotes
npm run build
```
