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

    let isPrime = number > 1;
    for (let divisor = 2; divisor <= Math.sqrt(number) && isPrime; divisor++) {
        if (number % divisor === 0) {
            isPrime = false;
        }
    }

    if (isPrime) {
        console.log(`${number} is a prime number.`);
    } else {
        console.log(`${number} is not a prime number.`);
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
