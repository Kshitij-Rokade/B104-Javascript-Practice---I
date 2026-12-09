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

    const digits = String(number).split('');
    const power = digits.length;
    let sum = 0;
    const calculation = [];

    for (const digitText of digits) {
        const digit = Number(digitText);
        sum += digit ** power;
        calculation.push(`${digit}^${power}`);
    }

    console.log(`${calculation.join(' + ')} = ${sum}`);
    if (sum === number) {
        console.log(`${number} is an Armstrong number.`);
    } else {
        console.log(`${number} is not an Armstrong number.`);
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
