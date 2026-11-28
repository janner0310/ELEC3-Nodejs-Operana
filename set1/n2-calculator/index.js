
// Name: JOFIL OPERANA
// Section: IV-BSIT-B
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

const operations = require("./operations");
const formatResult = require("./formatter");
const path = require("path");

const operation = process.argv[2]?.toLowerCase();
const values = process.argv.slice(3).map(Number);

const validOperations = ["add", "subtract", "multiply", "divide", "average"];

if (!validOperations.includes(operation)) {
    console.log("Error: Unknown operation.");
    console.log("Available operations: add, subtract, multiply, divide, average");
    process.exit(1);
}

if (values.length < 2 || values.some(number => !Number.isFinite(number))) {
    console.log("Error: Please provide at least two valid numbers.");
    console.log("Example: node index.js add 12 8");
    process.exit(1);
}

try {
    let result;

    switch (operation) {
        case "add":
            result = values.reduce((a, b) => operations.add(a, b));
            break;

        case "subtract":
            if (values.length !== 2) {
                throw new Error("Subtract requires exactly two numbers.");
            }
            result = operations.subtract(values[0], values[1]);
            break;

        case "multiply":
            result = values.reduce((a, b) => operations.multiply(a, b));
            break;

        case "divide":
            if (values.length !== 2) {
                throw new Error("Divide requires exactly two numbers.");
            }
            result = operations.divide(values[0], values[1]);
            break;

        case "average":
            result = operations.average(values);
            break;
    }

    console.log(formatResult(operation, values, result));
    console.log("Executed from:", path.basename(__filename));

} catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
}
