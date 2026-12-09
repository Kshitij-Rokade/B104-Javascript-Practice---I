
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => {
        rl.question(question, resolve);
    });
}

async function calculator() {

    console.log("\n===== SIMPLE CALCULATOR =====");
    console.log("1. Addition (+)");
    console.log("2. Subtraction (-)");
    console.log("3. Multiplication (*)");
    console.log("4. Division (/)");
    console.log("============================");

    const num1Input = await ask("Enter first number: ");
    const operator = await ask("Enter operator (+, -, *, /): ");
    const num2Input = await ask("Enter second number: ");

    const num1 = Number(num1Input);
    const num2 = Number(num2Input);

    if (
        num1Input.trim() === "" ||
        num2Input.trim() === "" ||
        !Number.isFinite(num1) ||
        !Number.isFinite(num2)
    ) {
        console.log("Error: Please enter valid numbers.");
        return;
    }

    let result;

    switch (operator.trim()) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                console.log("Error: Division by zero is not allowed.");
                return;
            }
            result = num1 / num2;
            break;

        default:
            console.log("Invalid operator!");
            return;
    }

    console.log("\n===== RESULT =====");
    console.log(`${num1} ${operator} ${num2} = ${result}`);
    console.log("==================");
}

calculator()
    .catch(error => console.error("Error:", error.message))
    .finally(() => rl.close());
