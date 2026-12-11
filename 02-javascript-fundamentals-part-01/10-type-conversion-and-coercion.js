// type conversion and coercion

// - type conversion - when a type is explicitly converted

const number = "25";
console.log(Number(number), number); // result: 25 '25'
console.log(Number(number) + 5); // result: 30
console.log(Number("John")); // result: NaN (not a number: an operation failed to produce a valid number)
console.log(typeof NaN); // result: number
console.log(String(25), 25); // result: '25' 25

// - type coercion - when javascript automatically converts types
// it happens whenever an operator is dealing with values that have different types.

console.log("Number " + "25"); // result: Number 25 (no coercion, both are strings)
console.log("Number " + 25); // result: Number 25 (+ operator triggers String coercion)
console.log(`Number ${25}`); // result: Number 25 (a template literal triggers String coercion)
console.log("25" - "10" - 3); // result: 12 (math operators other than + trigger Number coercion)
console.log("25" * "2"); // result: 50
console.log("25" > 18); // result: true (comparison operators trigger Number coercion when one side is a number)
