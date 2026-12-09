const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let year;
    while (true) {
        const input = await ask('Enter a year: ');
        year = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(year) && year > 0) break;
        console.log('Please enter a valid positive whole-number year.');
    }

    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        console.log(`${year} is a leap year.`);
    } else {
        console.log(`${year} is not a leap year.`);
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
