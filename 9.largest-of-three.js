const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function readNumber(message) {
    while (true) {
        const input = await ask(message);
        const value = Number(input.trim());
        if (input.trim() !== '' && Number.isFinite(value)) return value;
        console.log('Please enter a valid number.');
    }
}

async function main() {
    const first = await readNumber('Enter first number: ');
    const second = await readNumber('Enter second number: ');
    const third = await readNumber('Enter third number: ');

    let largest;
    if (first >= second && first >= third) {
        largest = first;
    } else if (second >= first && second >= third) {
        largest = second;
    } else {
        largest = third;
    }

    console.log(`The largest number is ${largest}.`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
