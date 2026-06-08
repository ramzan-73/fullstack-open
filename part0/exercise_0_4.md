# Exercise 0.4: New Note Diagram

The following sequence diagram details the request-response cycle when a user submits a new note on the traditional notes page.

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note over browser: User writes a note in the text field and clicks the Save button

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note
    activate server
    Note over server: Server extracts the form data, appends the new note to the list, and prepares a redirect
    server-->>browser: HTTP Status Code 302 (Redirect to /exampleapp/notes)
    deactivate server

    Note over browser: The redirect triggers the browser to reload the notes page

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: main.css stylesheet file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: main.js JavaScript file
    deactivate server

    Note over browser: The browser executes the JavaScript file, which initiates the JSON fetch request

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: JSON data array (including the new note)
    deactivate server

    Note over browser: Browser renders the updated notes list on the page using the callback function
```
