// truthy and falsy values

// - falsy values
// there are 5 falsy values (besides false itself): 0, "", undefined, null, NaN
// not exactly false, but becomes false when converted to a boolean

console.log(Boolean(0)); // result: false
console.log(Boolean(undefined)); // result: false
console.log(Boolean("")); // result: false
console.log(Boolean(null)); // result: false
console.log(Boolean(NaN)); // result: false
console.log(Boolean(false)); // result: false

// - truthy values
// any value that is not falsy is truthy (converted to true)

console.log(Boolean("0")); // result: true
console.log(Boolean(" ")); // result: true
console.log(Boolean(true)); // result: true
console.log(Boolean("John")); // result: true
console.log(Boolean({})); // result: true

// in practice, javascript converts to boolean automatically (coercion) in:
// if/else conditions and logical operators (&&, ||, !)

const money = 0;
if (money) {
  console.log("Don't spend it all");
} else {
  console.log("You should get a job!");
}
// result: You should get a job! (0 is falsy)

let height; // undefined
if (height) {
  console.log("Height is defined");
} else {
  console.log("Height is undefined");
}
// result: Height is undefined
// careful: if height were 0, it would also say "undefined", because 0 is falsy
