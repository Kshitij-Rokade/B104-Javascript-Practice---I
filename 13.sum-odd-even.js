let evenSum = 0;
let oddSum = 0;

for (let number = 1; number <= 100; number++) {
    if (number % 2 === 0) {
        evenSum += number;
    } else {
        oddSum += number;
    }
}

console.log(`Sum of even numbers: ${evenSum}`);
console.log(`Sum of odd numbers: ${oddSum}`);
