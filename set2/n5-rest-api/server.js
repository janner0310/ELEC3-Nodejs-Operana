// Name: JOFIL OPERANA
// Section: IV-BSIT-B
// Activity: N5 - HTTP Methods and REST API
// Date: December 6, 2026



const http = require("http");

const PORT = 8001;

// Sample student records.
let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT", year: 4 },
    { id: 2, name: "Maria Santos", course: "BSIT", year: 3 },
    { id: 3, name: "Pedro Reyes", course: "BSCS", year: 2 }
];

// Helper function to read JSON request data.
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

// Helper function to send JSON responses.
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data, null, 2));
}

// Create the HTTP server.
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    // GET: Retrieve all students.
    if (req.method === "GET" && pathname === "/api/students") {
        sendJSON(res, 200, students);
    }

    // GET: Retrieve a student by ID.
    else if (req.method === "GET" && pathname.startsWith("/api/students/")) {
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
                sendJSON(res, 400, { message: "Please provide valid student details." });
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

    // PUT: Update an existing student.
    else if (req.method === "PUT" && pathname.startsWith("/api/students/")) {
        const id = Number(pathname.split("/")[3]);
        const student = students.find(item => item.id === id);

        if (!student) {
            sendJSON(res, 404, { message: "Student not found." });
            return;
        }

        try {
            const data = await readBody(req);

            if (!data.name || !data.course || !Number.isInteger(data.year)) {
                sendJSON(res, 400, { message: "Please provide valid student details." });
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
    else if (req.method === "DELETE" && pathname.startsWith("/api/students/")) {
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

    // Handle unknown routes.
    else {
        sendJSON(res, 404, { message: "API endpoint not found." });
    }
});

// Start the server.
server.listen(PORT, () => {
    console.log(`Student API server is running at http://localhost:${PORT}`);
});