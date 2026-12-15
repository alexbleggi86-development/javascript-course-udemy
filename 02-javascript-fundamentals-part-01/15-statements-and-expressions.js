// statements and expressions

// expressions
// an expression produces a value.
3 + 4;

// statements
// a statement doesn't produce a value by itself.

// the whole if is a statement
if (23 > 10) {
  const value = "23 is bigger"; // this is an expression
}

// template literals only accept expressions inside ${}, not statements
console.log(`John is ${2037 - 1991} years old`); // result: John is 46 years old
// console.log(`${if (true) {...}}`); // SyntaxError: an if statement is not allowed here
