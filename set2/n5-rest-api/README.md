# N5: HTTP Methods and REST API

**Name:** JOFIL OPERANA  
**Section:** IV-BSIT-B  
**Activity:** N5 - HTTP Methods and REST API  
**Date:** December 5, 2026

## Description
This activity demonstrates how to create a simple Student REST API using Node.js and its built-in HTTP module.

The API supports retrieving, adding, updating, and deleting student records.

## HTTP Methods and Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run:

\`\`\`bash
node set2/n5-rest-api/server.js
\`\`\`

4. The server runs at http://localhost:8001.

## Testing
All HTTP methods were tested using Thunder Client.

Screenshots of the API tests are saved in the `screenshots` folder.