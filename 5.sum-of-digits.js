const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let number;
    while (true) {
        const input = await ask('Enter a non-negative integer: ');
        number = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(number) && number >= 0) break;
        console.log('Please enter a non-negative whole number.');
    }

    let remaining = number;
    let sum = 0;
    const digits = [];

    do {
        const digit = remaining % 10;
        digits.push(digit);
        sum += digit;
        remaining = Math.floor(remaining / 10);
    } while (remaining > 0);

    digits.reverse();
    console.log(digits.join('+'));
    console.log(`Sum of digits: ${sum}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
