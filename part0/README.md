# Part 0: Fundamentals of Web Apps

This directory is dedicated to the exercises of **Part 0** of the Full Stack Open course. The exercises in this section focus on understanding the traditional request-response cycle, AJAX, and Single Page Application architecture.

## 📝 Exercises Checklist

- [x] **[Exercise 0.4: New Note Diagram](file:///Users/mohammedramzan/fullstack/part0/exercise_0_4.md)**
  - Create a sequence diagram showing the request-response cycle when a user submits a new note on the traditional notes page.
- [x] **[Exercise 0.5: Single Page App Diagram](file:///Users/mohammedramzan/fullstack/part0/exercise_0_5.md)**
  - Create a sequence diagram showing the request-response cycle when a user opens the single page app version of the notes app.
- [x] **[Exercise 0.6: New Note in Single Page App Diagram](file:///Users/mohammedramzan/fullstack/part0/exercise_0_6.md)**
  - Create a sequence diagram showing the request-response cycle when a user adds a new note in the single page app version.

---

## 🎨 How to write your diagrams

You can use **Mermaid.js** directly inside this markdown file to render beautiful sequence diagrams. 

Here is an example sequence diagram format:

```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: The browser starts executing the JavaScript code that fetches the JSON from the server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "HTML is easy", "date": "2023-1-1" }, ...]
    deactivate server

    Note right of browser: The browser executes the callback function that renders the notes
```

Edit this file or create separate `.md` files to compile your diagrams for submission.
