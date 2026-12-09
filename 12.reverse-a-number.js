const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let number;
    while (true) {
        const input = await ask('Enter a whole number: ');
        number = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(number)) break;
        console.log('Please enter a valid whole number.');
    }

    const sign = number < 0 ? -1 : 1;
    let remaining = Math.abs(number);
    let reversed = 0;

    while (remaining > 0) {
        const digit = remaining % 10;
        reversed = reversed * 10 + digit;
        remaining = Math.floor(remaining / 10);
    }

    reversed *= sign;
    console.log(`Reversed number: ${reversed}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
