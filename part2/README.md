# Part 2: Communicating with Server

This directory is dedicated to the exercises of **Part 2** of the Full Stack Open course. You will learn how to render data collections, handle forms, fetch data from a server using `axios` and `useEffect`, write services for communication, and style React components.

## 📝 Exercises Checklist

- [x] **Course Info Refactoring (Exercises 2.1 - 2.5)** → `part2/courseinfo`
  - [x] 2.1: course info, step6
  - [x] 2.2: course info, step7
  - [x] 2.3: course info, step8
  - [x] 2.4: course info, step9
  - [x] 2.5: course info, step10
- [x] **Phonebook (Exercises 2.6 - 2.17)** → `part2/phonebook`
  - [x] 2.6: phonebook, step1
  - [x] 2.7: phonebook, step2
  - [x] 2.8: phonebook, step3
  - [x] 2.9: phonebook, step4
  - [x] 2.10: phonebook, step5
  - [x] 2.11: phonebook, step6 (fetching from JSON server)
  - [x] 2.12: phonebook, step7 (sending post requests)
  - [x] 2.13: phonebook, step8 (service module)
  - [x] 2.14: phonebook, step9 (deleting records)
  - [x] 2.15: phonebook, step10 (updating numbers)
  - [x] 2.16: phonebook, step11 (success notifications)
  - [x] 2.17: phonebook, step12 (error handling)
- [x] **Data for Countries (Exercises 2.18 - 2.20)** → `part2/countries`
  - [x] 2.18: data for countries, step1
  - [x] 2.19: data for countries, step2
  - [x] 2.20: data for countries, step3

---

## 🛠️ Running the Apps

```bash
# Phonebook (mock server + Vite frontend)
cd part2/phonebook
npm install
npm run server   # Terminal 1 (json-server on port 3001)
npm run dev      # Terminal 2 (Vite dev server)

# Data for Countries (optional weather key in .env)
cd part2/countries
VITE_SOME_KEY=your_key npm run dev
```
