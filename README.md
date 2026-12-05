# ELEC3 - Node.js Activities

**Name:** JOFIL OPERANA  
**Section:** IV-BSIT-B  
**Course:** ELEC 3 - Node.js

This repository contains my ELEC 3 Node.js programming activities.

## Set 1 Activities

### N1 - Project Setup and Package Management
**Folder:** [set1/n1-setup](set1/n1-setup/)

- Initialized a Node.js project using npm.
- Practiced understanding `package.json`.
- Installed and used regular and development dependencies.
- Used Day.js to display the current date and time.

**Run command:**
```bash
cd set1/n1-setup
npm install
npm start
```

### N2 - Modular Calculator
**Folder:** [set1/n2-calculator](set1/n2-calculator/)

- Created a calculator using Node.js modules.
- Used `operations.js` for mathematical operations.
- Used `formatter.js` to format calculation results.
- Practiced importing and exporting modules.

**Run command:**
```bash
cd set1/n2-calculator
node index.js add 12 8
```

### N3 - File Manager using fs and path
**Folder:** [set1/n3-file-manager](set1/n3-file-manager/)

- Created a file manager using the built-in `fs` and `path` modules.
- Implemented create, read, update, delete, and list commands.
- Practiced handling missing files.

**Run commands:**
```bash
cd set1/n3-file-manager

node index.js create notes.txt "Hello Node.js"
node index.js read notes.txt
node index.js update notes.txt "Additional content"
node index.js list
node index.js delete notes.txt
```

## Repository Structure

```text
ELEC3-Nodejs-Operana/
├── set1/
│   ├── n1-setup/
│   ├── n2-calculator/
│   └── n3-file-manager/
├── set2/
│   ├── n4-server/
│   ├── n5-rest-api/
│   └── n6-middleware/
├── .gitignore
└── README.md
```

## Notes

- Each activity contains its own source code and README.
- Screenshots of program executions are included in the activity folders.
- The `node_modules/` directory is excluded through `.gitignore`.



## Set 2 Activities

### N4 - Basic HTTP Server
**Folder:** [set2/n4-server](set2/n4-server/)

- Created a basic HTTP server using Node.js.
- Implemented routes for Home, About, and Contact.
- Practiced handling HTTP status codes and 404 errors.

**Run command:**
```bash
node set2/n4-server/server.js
```

### N5 - HTTP Methods and REST API
**Folder:** [set2/n5-rest-api](set2/n5-rest-api/)

- Created a Student REST API using the built-in HTTP module.
- Implemented GET, POST, PUT, and DELETE methods.
- Practiced retrieving, adding, updating, and deleting student records.
- Tested API endpoints using Thunder Client.

**Run command:**
```bash
node set2/n5-rest-api/server.js
```

### N6 - Middleware and API Testing
**Folder:** [set2/n6-middleware](set2/n6-middleware/)

- Created custom logger middleware.
- Implemented JSON response header middleware.
- Practiced using `next()` to continue request processing.
- Tested API endpoints using Thunder Client.

**Run command:**
```bash
node set2/n6-middleware/server.js
```
