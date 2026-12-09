const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let rows;
    while (true) {
        const input = await ask('Enter number of rows (1 to 9): ');
        rows = Number(input.trim());
        if (input.trim() !== '' && Number.isInteger(rows) && rows >= 1 && rows <= 9) break;
        console.log('Please enter a whole number from 1 to 9.');
    }

    for (let row = 1; row <= rows; row++) {
        let line = ' '.repeat(rows - row);

        // Increasing numbers
        for (let number = 1; number <= row; number++) {
            line += number;
        }

        // Decreasing numbers
        for (let number = row - 1; number >= 1; number--) {
            line += number;
        }

        console.log(line);
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
