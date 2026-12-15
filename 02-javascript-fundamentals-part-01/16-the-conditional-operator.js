// the conditional (ternary) operator

// - syntax: condition ? valueIfTrue : valueIfFalse
// - it's an operator, so it's an expression: it produces a value
// - that's why it can be stored in a variable or used inside ${}, unlike if/else (a statement)

const number = 25;
const result = number >= 30 ? "is" : "is not";
console.log(result); // result: is not

console.log(`${number} ${number >= 30 ? "is" : "is not"} 30 or more`); // result: 25 is not 30 or more
