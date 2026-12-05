# N4 - Basic HTTP Server

**Name:** JOFIL OPERANA  
**Section:** IV-BSIT-B  
**Activity:** N5 - HTTP Methods and REST API  
**Date:** December 5, 2026

## Description
A simple HTTP server built using Node.js and its built-in HTTP module. It responds to different browser requests depending on the requested URL.

## Features
- Uses the built-in HTTP module.
- Runs on port 8000.
- Displays a home page with name and section.
- Provides About and Contact pages.
- Returns a 404 response for unknown routes.

## Routes

| URL | Description | Status |
|---|---|---|
| `/` | Home page | 200 |
| `/about` | About page | 200 |
| `/contact` | Contact page | 200 |
| `/unknown` | Page not found | 404 |

## How to Run

```bash
node set2/n4-server/server.js
```

Open your browser and visit:

`http://localhost:8000`

## Screenshots

See the `screenshots` folder for the tested routes.
