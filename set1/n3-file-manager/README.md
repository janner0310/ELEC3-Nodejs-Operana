# N3 - File Manager using fs and path

## Description
This activity demonstrates how to create a simple file manager using Node.js built-in modules: fs and path.

## Features
- Create text files
- Read file contents
- Update files by appending text
- Delete text files
- List files with their names, extensions, full paths, and contents
- Handle missing files without crashing

## Modules Used
- `fs` - Performs file operations such as creating, reading, updating, deleting, and listing files.
- `path` - Builds file paths and retrieves file names and extensions.

## How to Run
Open the terminal inside the n3-file-manager folder.

Examples:

    node index.js create notes.txt "Hello World"
    node index.js read notes.txt
    node index.js update notes.txt "Additional content"
    node index.js delete notes.txt
    node index.js list

## Folder Structure
- `index.js` - Main file manager program.
- `files/` - Stores the text files managed by the program.
- `screenshots/` - Contains screenshots of the program tests.

## Sample Files
The `files` folder contains at least three text files created using the program.
