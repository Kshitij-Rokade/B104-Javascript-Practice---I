const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    const text = await ask('Enter a string: ');
    let vowels = 0;
    let consonants = 0;

    for (const character of text.toLowerCase()) {
        if (/[a-z]/.test(character)) {
            if ('aeiou'.includes(character)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }

    console.log(`Vowels: ${vowels}`);
    console.log(`Consonants: ${consonants}`);
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
