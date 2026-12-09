const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let number;
    while (true) {
        const input = await ask('Enter a non-negative whole number: ');
        number = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(number) && number >= 0) break;
        console.log('Please enter a non-negative whole number.');
    }

    let factorial = 1;
    let counter = number;
    const factors = [];

    while (counter > 0) {
        factorial *= counter;
        factors.push(counter);
        counter--;
    }

    console.log(`Factorial of ${number}: ${factorial}`);
    console.log(number === 0 ? '0! = 1' : factors.join(' * '));
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
