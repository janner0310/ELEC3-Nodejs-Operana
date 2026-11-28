# N2 - Modular Calculator

## Description
This activity demonstrates how to create a modular calculator using Node.js. It uses separate JavaScript files for mathematical operations and result formatting.

## Features
- Addition
- Subtraction
- Multiplication
- Division
- Average
- Division-by-zero error handling
- Unknown-operation error handling

## Modules
- `index.js` - Reads command-line arguments and runs the calculator.
- `operations.js` - Contains the mathematical functions.
- `formatter.js` - Formats the calculation results.
- Built-in `path` module - Displays the current file name.

## How to Run
Open the terminal inside the n2-calculator folder.

Examples:

    node index.js add 12 8
    node index.js subtract 20 8
    node index.js multiply 6 7
    node index.js divide 20 4
    node index.js average 10 20 30 40

## Screenshots
See the `screenshots` folder for the combined test results, including successful operations and error handling.
