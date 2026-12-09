const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let guess = 0;

    while (guess !== secretNumber) {
        const input = await ask('Guess the number (1 to 10): ');
        guess = Number(input.trim());

        if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
            console.log('Please enter a whole number from 1 to 10.');
            continue;
        }

        if (guess < secretNumber) {
            console.log('Too low! Try again.');
        } else if (guess > secretNumber) {
            console.log('Too high! Try again.');
        }
    }

    console.log('Correct! You guessed the number.');
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
