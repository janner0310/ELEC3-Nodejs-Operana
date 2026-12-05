# N6: Middleware and API Testing+

**Name:** JOFIL OPERANA  
**Section:** IV-BSIT-B  
**Activity:** N6 - Middleware and API Testing  
**Date:** December 6, 2026

## Description

This activity demonstrates the use of middleware in a Node.js Student REST API using the built-in HTTP module.

Two custom middleware functions are implemented:

1. **Logger Middleware** – Logs the HTTP method, URL, and date and time of every request in the terminal.
2. **JSON Middleware** – Sets the Content-Type response header to application/json.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## How to Run

Run this command in the project terminal:

```bash
node set2/n6-middleware/server.js
```

The server runs at:

`http://localhost:8002`

## Testing

All API endpoints were tested using Thunder Client. Screenshots of the requests and responses are saved in the `screenshots` folder.