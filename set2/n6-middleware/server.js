
// Name: JOFIL OPERANA
// Section: IV-BSIT-B
// Activity: N6 - Middleware and API Testing
// Date: December 6, 2026

const http = require("http");

const PORT = 8002;

// Sample student records.
let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT", year: 4 },
    { id: 2, name: "Maria Santos", course: "BSIT", year: 3 },
    { id: 3, name: "Pedro Reyes", course: "BSCS", year: 2 }
];

// Middleware 1: Logs request details.
function loggerMiddleware(req, res, next) {
    console.log(
        `${req.method} ${req.url} - ${new Date().toLocaleString()}`
    );
    next();
}

// Middleware 2: Sets the JSON response header.
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Run middleware functions in order.
const middlewares = [loggerMiddleware, jsonMiddleware];

function runMiddlewares(req, res, index = 0) {
    if (index < middlewares.length) {
        middlewares[index](req, res, () => {
            runMiddlewares(req, res, index + 1);
        });
    } else {
        handleRequest(req, res);
    }
}

// Read JSON request body.
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

// Send JSON response.
// Content-Type is already set by the middleware.
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data, null, 2));
}

// Handle API requests.
async function handleRequest(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    // GET: Retrieve all students.
    if (req.method === "GET" && pathname === "/api/students") {
        sendJSON(res, 200, students);
    }

    // GET: Retrieve a student by ID.
    else if (
        req.method === "GET" &&
        pathname.startsWith("/api/students/")
    ) {
        const id = Number(pathname.split("/")[3]);
        const student = students.find(item => item.id === id);

        if (student) {
            sendJSON(res, 200, student);
        } else {
            sendJSON(res, 404, { message: "Student not found." });
        }
    }

    // POST: Add a new student.
    else if (req.method === "POST" && pathname === "/api/students") {
        try {
            const data = await readBody(req);

            if (!data.name || !data.course || !Number.isInteger(data.year)) {
                sendJSON(res, 400, {
                    message: "Please provide valid student details."
                });
                return;
            }

            const newStudent = {
                id: students.length > 0
                    ? Math.max(...students.map(item => item.id)) + 1
                    : 1,
                name: data.name,
                course: data.course,
                year: data.year
            };

            students.push(newStudent);

            sendJSON(res, 201, {
                message: "Student added successfully.",
                student: newStudent
            });
        } catch (error) {
            sendJSON(res, 400, { message: "Invalid JSON data." });
        }
    }

    // PUT: Update a student.
    else if (
        req.method === "PUT" &&
        pathname.startsWith("/api/students/")
    ) {
        const id = Number(pathname.split("/")[3]);
        const student = students.find(item => item.id === id);

        if (!student) {
            sendJSON(res, 404, { message: "Student not found." });
            return;
        }

        try {
            const data = await readBody(req);

            if (!data.name || !data.course || !Number.isInteger(data.year)) {
                sendJSON(res, 400, {
                    message: "Please provide valid student details."
                });
                return;
            }

            student.name = data.name;
            student.course = data.course;
            student.year = data.year;

            sendJSON(res, 200, {
                message: "Student updated successfully.",
                student: student
            });
        } catch (error) {
            sendJSON(res, 400, { message: "Invalid JSON data." });
        }
    }

    // DELETE: Remove a student.
    else if (
        req.method === "DELETE" &&
        pathname.startsWith("/api/students/")
    ) {
        const id = Number(pathname.split("/")[3]);
        const index = students.findIndex(item => item.id === id);

        if (index === -1) {
            sendJSON(res, 404, { message: "Student not found." });
        } else {
            const deletedStudent = students.splice(index, 1)[0];

            sendJSON(res, 200, {
                message: "Student deleted successfully.",
                student: deletedStudent
            });
        }
    }

    // Handle unknown endpoints.
    else {
        sendJSON(res, 404, { message: "API endpoint not found." });
    }
}

// Create the HTTP server.
const server = http.createServer((req, res) => {
    runMiddlewares(req, res);
});

// Start the server.
server.listen(PORT, () => {
    console.log(`Student API with middleware running at http://localhost:${PORT}`);
});
