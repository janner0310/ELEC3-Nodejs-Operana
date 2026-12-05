// Name: JOFIL OPERANA
// Section: IV-BSIT-B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;

// Create the HTTP server.
const server = http.createServer((req, res) => {
    // Home page
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Welcome to My Web Server!</h1>
            <p>Name: JOFIL OPERANA</p>
            <p>Section: IV-BSIT-B</p>
            <p>School: Pangasinan State University - Lingayen Campus</p>
            <p>Activity: N4 - Basic HTTP Server</p>
        `);
    }

    // About page
    else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About</h1>
            <p>Hello stranger! I am Jofil, a BSIT student 4th year interested in technology, programming, and learning new skills</p>
            <p>Also I enjoy physical activities like working out, running, and jogging</p>
        `);
    }

    // Contact page
    else if (req.url === "/contact" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Contact</h1>
            <p>Name: JOFIL OPERANA</p>
            <p>Email: jofiloperanaa.com</p>
            <p>No.: 123-456-7890</p>
        `);
    }

    // Handle unknown routes
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
});

// Start the server.
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
