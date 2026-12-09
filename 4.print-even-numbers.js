const evenNumbers = [];

for (let number = 1; number <= 20; number++) {
    if (number % 2 === 0) {
        evenNumbers.push(number);
    }
}

console.log(evenNumbers.join(', '));
