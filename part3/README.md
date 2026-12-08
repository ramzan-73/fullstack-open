# Part 3: Programming a Server with NodeJS and Express

This directory is dedicated to the exercises of **Part 3** of the Full Stack Open course (`part3/phonebook-backend`).

## 📝 Exercises Checklist

- [x] **Phonebook Backend (Exercises 3.1 - 3.8)** → `part3/phonebook-backend`
  - [x] 3.1: phonebook backend, step1 (list all entries)
  - [x] 3.2: phonebook backend, step2 (info page)
  - [x] 3.3: phonebook backend, step3 (single entry view)
  - [x] 3.4: phonebook backend, step4 (deletion)
  - [x] 3.5: phonebook backend, step5 (add entry)
  - [x] 3.6: phonebook backend, step6 (validation errors)
  - [x] 3.7: phonebook backend, step7 (morgan logging)
  - [x] 3.8: phonebook backend, step8 (logging request body)
- [x] **Deployment & Integration (Exercises 3.9 - 3.11)**
  - [x] 3.9: phonebook backend, step9 (integrate with frontend)
  - [x] 3.10: phonebook backend, step10 (deployment-ready configuration)
  - [x] 3.11: phonebook backend, step11 (full stack production build in `dist/`)
- [x] **MongoDB & Mongoose (Exercises 3.12 - 3.18)**
  - [x] 3.12: command-line database (`mongo.js`)
  - [x] 3.13: phonebook database, step1 (get all from DB)
  - [x] 3.14: phonebook database, step2 (save new to DB)
  - [x] 3.15: phonebook database, step3 (delete from DB)
  - [x] 3.16: phonebook database, step4 (express error handler)
  - [x] 3.17: phonebook database, step5 (update entry in DB)
  - [x] 3.18: phonebook database, step6 (info and single routes with DB)
- [x] **Validation & Quality (Exercises 3.19 - 3.22)**
  - [x] 3.19: phonebook database, step7 (mongoose validation for unique name)
  - [x] 3.20: phonebook database, step8 (validation for number length & format)
  - [x] 3.21: deploying database-backed app to production (`dist/` + `.env.example`)
  - [x] 3.22: ESLint configuration and fixing warnings

---

## 🛠️ Running the Backend

```bash
cd part3/phonebook-backend
npm install
cp .env.example .env   # set MONGODB_URI
npm run dev
```
