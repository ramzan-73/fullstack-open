# Part 3: Programming a Server with NodeJS and Express

This directory is dedicated to the exercises of **Part 3** of the Full Stack Open course. You will build backend servers with Node.js and Express, store data in MongoDB using Mongoose, deploy applications to production, and enforce code quality.

## 📝 Exercises Checklist

- [ ] **Phonebook Backend (Exercises 3.1 - 3.8)**
  - [ ] 3.1: phonebook backend, step1 (list all entries)
  - [ ] 3.2: phonebook backend, step2 (info page)
  - [ ] 3.3: phonebook backend, step3 (single entry view)
  - [ ] 3.4: phonebook backend, step4 (deletion)
  - [ ] 3.5: phonebook backend, step5 (add entry)
  - [ ] 3.6: phonebook backend, step6 (validation errors)
  - [ ] 3.7: phonebook backend, step7 (morgan logging)
  - [ ] 3.8: phonebook backend, step8 (logging request body)
- [ ] **Deployment & Integration (Exercises 3.9 - 3.11)**
  - [ ] 3.9: phonebook backend, step9 (integrate with frontend)
  - [ ] 3.10: phonebook backend, step10 (deploy to Internet)
  - [ ] 3.11: phonebook backend, step11 (full stack deployment)
- [ ] **MongoDB & Mongoose (Exercises 3.12 - 3.18)**
  - [ ] 3.12: command-line database (mongo.js)
  - [ ] 3.13: phonebook database, step1 (get all from DB)
  - [ ] 3.14: phonebook database, step2 (save new to DB)
  - [ ] 3.15: phonebook database, step3 (delete from DB)
  - [ ] 3.16: phonebook database, step4 (express error handler)
  - [ ] 3.17: phonebook database, step5 (update entry in DB)
  - [ ] 3.18: phonebook database, step6 (info and single routes with DB)
- [ ] **Validation & Quality (Exercises 3.19 - 3.22)**
  - [ ] 3.19: phonebook database, step7 (mongoose validation for unique name)
  - [ ] 3.20: phonebook database, step8 (validation for number length)
  - [ ] 3.21: deploying database-backed app to production
  - [ ] 3.22: ESLint configuration and fixing warnings

---

## 🛠️ Setting up Node.js Backend

To create a new Node.js server inside this folder:

1. Initialize a new Node project:
   ```bash
   npm init -y
   ```
2. Install Express:
   ```bash
   npm install express
   ```
3. Install development tools:
   ```bash
   npm install --save-dev nodemon
   ```
4. Configure scripts in `package.json`:
   ```json
   "scripts": {
     "start": "node index.js",
     "dev": "nodemon index.js"
   }
   ```
