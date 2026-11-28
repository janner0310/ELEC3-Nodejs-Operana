// Name: JOFIL OPERANA
// Section: IV-BSIT-B
// Activity: N3 - File Manager using fs and path
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

const filesDirectory = path.join(__dirname, "files");

if (!fs.existsSync(filesDirectory)) {
    fs.mkdirSync(filesDirectory);
}

const command = process.argv[2];
const fileName = process.argv[3];
const filePath = path.join(filesDirectory, fileName || "");

const content = process.argv.slice(4).join(" ");

switch (command) {
    case "create":
        if (!fileName || !content) {
            console.log('Usage: node index.js create filename.txt "Content"');
            break;
        }

        if (fs.existsSync(filePath)) {
            console.log("Error: File already exists.");
            break;
        }

        fs.writeFileSync(filePath, content);
        console.log("File created successfully:", fileName);
        break;

    case "read":
        if (!fs.existsSync(filePath)) {
            console.log("Error: File not found.");
            break;
        }

        console.log("File content:");
        console.log(fs.readFileSync(filePath, "utf8"));
        break;

    case "update":
        if (!fs.existsSync(filePath)) {
            console.log("Error: File not found.");
            break;
        }

        if (!content) {
            console.log('Usage: node index.js update filename.txt "Additional content"');
            break;
        }

        fs.appendFileSync(filePath, "\n" + content);
        console.log("File updated successfully:", fileName);
        break;

    case "delete":
        if (!fs.existsSync(filePath)) {
            console.log("Error: File not found.");
            break;
        }

        fs.unlinkSync(filePath);
        console.log("File deleted successfully:", fileName);
        break;

    case "list":
        const files = fs.readdirSync(filesDirectory);

        if (files.length === 0) {
            console.log("No files found.");
            break;
        }

        console.log("Files in directory:");

        files.forEach(file => {
            const fullPath = path.join(filesDirectory, file);
            const extension = path.extname(file);
            const name = path.basename(file);
            const fileContent = fs.readFileSync(fullPath, "utf8");

            console.log("\nFile name:", name);
            console.log("Extension:", extension);
            console.log("Full path:", fullPath);
            console.log("Content:", fileContent);
        });
        break;

    default:
        console.log("Unknown command.");
        console.log("Available commands: create, read, update, delete, list");
}
