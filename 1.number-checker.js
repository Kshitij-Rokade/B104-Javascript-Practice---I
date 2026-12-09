const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let number;
    while (true) {
        const input = await ask('Enter a number: ');
        number = Number(input.trim());
        if (input.trim() !== '' && Number.isFinite(number)) break;
        console.log('Please enter a valid number.');
    }

    if (number > 0) {
        console.log('The number is positive.');
    } else if (number < 0) {
        console.log('The number is negative.');
    } else {
        console.log('The number is zero.');
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
