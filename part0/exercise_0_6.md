# Exercise 0.6: New Note in Single Page App Diagram

The following sequence diagram details the request-response cycle when a user adds a new note in the Single Page Application (SPA) version of the notes app.

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note over browser: User writes a note in the text field and clicks the Save button

    Note over browser: The submit handler in spa.js prevents default form submission (reload)
    Note over browser: The JS code appends the new note to the local list and rerenders the notes list in the DOM immediately

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    Note over server: Server appends the received JSON note object to the list of notes on the server
    server-->>browser: HTTP Status Code 201 Created (JSON: {"message": "note created"})
    deactivate server

    Note over browser: The browser does not reload the page or fetch new resources since the UI is already updated
```
