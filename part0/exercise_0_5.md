# Exercise 0.5: Single Page App Diagram

The following sequence diagram details the request-response cycle when a user opens the Single Page Application (SPA) version of the notes app.

```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa
    activate server
    server-->>browser: HTML document (SPA structure)
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: main.css stylesheet file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa.js
    activate server
    server-->>browser: spa.js JavaScript file
    deactivate server

    Note over browser: The browser executes the spa.js file, which initiates the JSON fetch request

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: JSON data array containing the notes
    deactivate server

    Note over browser: Browser renders the notes list dynamically using DOM manipulation (via spa.js) without reloading the page
```
