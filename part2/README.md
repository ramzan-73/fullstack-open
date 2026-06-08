# Part 2: Communicating with Server

This directory is dedicated to the exercises of **Part 2** of the Full Stack Open course. You will learn how to render data collections, handle forms, fetch data from a server using `axios` and `useEffect`, write services for communication, and style React components.

## 📝 Exercises Checklist

- [ ] **Course Info Refactoring (Exercises 2.1 - 2.5)**
  - [ ] 2.1: course info, step6
  - [ ] 2.2: course info, step7
  - [ ] 2.3: course info, step8
  - [ ] 2.4: course info, step9
  - [ ] 2.5: course info, step10
- [ ] **Phonebook (Exercises 2.6 - 2.17)**
  - [ ] 2.6: phonebook, step1
  - [ ] 2.7: phonebook, step2
  - [ ] 2.8: phonebook, step3
  - [ ] 2.9: phonebook, step4
  - [ ] 2.10: phonebook, step5
  - [ ] 2.11: phonebook, step6 (fetching from JSON server)
  - [ ] 2.12: phonebook, step7 (sending post requests)
  - [ ] 2.13: phonebook, step8 (service module)
  - [ ] 2.14: phonebook, step9 (deleting records)
  - [ ] 2.15: phonebook, step10 (updating numbers)
  - [ ] 2.16: phonebook, step11 (success notifications)
  - [ ] 2.17: phonebook, step12 (error handling)
- [ ] **Data for Countries (Exercises 2.18 - 2.20)**
  - [ ] 2.18: data for countries, step1
  - [ ] 2.19: data for countries, step2
  - [ ] 2.20: data for countries, step3

---

## 🛠️ Setting up the Mock Server (json-server)

For exercises involving communication with a mock backend (starting with 2.11), you will use `json-server`.

1. Install `json-server` as a development dependency:
   ```bash
   npm install json-server --save-dev
   ```
2. Create a `db.json` file in the root of your project:
   ```json
   {
     "persons": [
       { "name": "Arto Hellas", "number": "040-123456", "id": "1" }
     ]
   }
   ```
3. Add a script to run the server in `package.json`:
   ```json
   "scripts": {
     "server": "json-server --port 3001 --watch db.json"
   }
   ```
4. Run the JSON server:
   ```bash
   npm run server
   ```
