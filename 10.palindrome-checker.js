const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (message) => new Promise(resolve => rl.question(message, resolve));

async function main() {
    const text = await ask('Enter a string: ');
    const reversed = text.split('').reverse().join('');

    if (text.toLowerCase() === reversed.toLowerCase()) {
        console.log(`${text} is a palindrome.`);
    } else {
        console.log(`${text} is not a palindrome.`);
    }
    rl.close();
}
main().catch(error => { console.error(error); rl.close(); });
