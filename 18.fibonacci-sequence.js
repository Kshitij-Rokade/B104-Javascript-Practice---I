const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    let terms;
    while (true) {
        const input = await ask('How many terms? ');
        terms = Number(input.trim());
        if (input.trim() !== '' && Number.isSafeInteger(terms) && terms >= 0) break;
        console.log('Please enter a non-negative whole number.');
    }

    const sequence = [];
    let first = 0;
    let second = 1;

    for (let i = 0; i < terms; i++) {
        sequence.push(first);
        const next = first + second;
        first = second;
        second = next;
    }

    console.log(`Fibonacci sequence: ${sequence.join(', ')}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
