const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function readNumber(message, integerOnly = false) {
    while (true) {
        const input = await ask(message);
        const value = Number(input.trim());
        if (input.trim() !== '' && Number.isFinite(value) && (!integerOnly || Number.isSafeInteger(value))) {
            return value;
        }
        console.log(integerOnly ? 'Please enter a valid whole number.' : 'Please enter a valid number.');
    }
}

async function main() {
    const count = await readNumber('How many numbers? ', true);
    if (count <= 0) {
        console.log('The count must be greater than zero.');
        rl.close();
        return;
    }

    let sum = 0;
    const numbers = [];

    for (let i = 1; i <= count; i++) {
        const value = await readNumber(`Enter number ${i}: `);
        numbers.push(value);
        sum += value;
    }

    const average = sum / count;
    console.log(`Numbers: ${numbers.join(', ')}`);
    console.log(`Sum: ${sum}`);
    console.log(`Average: ${average}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
