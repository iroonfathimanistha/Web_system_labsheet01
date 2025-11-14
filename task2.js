//2. Array Methods
//Task 2.1: Transforming Arrays

const numbers = [2, 5, 8, 10, 12];

// map(): double each number
const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

// filter(): numbers > 6
const greaterThan6 = numbers.filter(num => num > 6);
console.log("Filtered (>6):", greaterThan6);

// reduce(): sum of numbers
const sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

//task 2.2
console.log("Includes 8:", numbers.includes(8));
console.log("Index of 10:", numbers.indexOf(10));

// Sort ascending
const sorted = [...numbers].sort((a, b) => a - b);
console.log("Sorted:", sorted);


