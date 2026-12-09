const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let number;
    while (true) {
        const input = await ask('Enter a positive whole number: ');
        number = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(number) && number > 0) break;
        console.log('Please enter a positive whole number.');
    }

    const divisors = [];
    for (let divisor = 1; divisor <= number; divisor++) {
        if (number % divisor === 0) {
            divisors.push(divisor);
        }
    }

    console.log(`Divisors of ${number}: ${divisors.join(', ')}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
