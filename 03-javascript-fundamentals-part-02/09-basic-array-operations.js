"use strict";

// 01. Adding elements:
// push method

const friends = ["Michael", "Steven", "Peter"];

// push, adds to the end of an array
friends.push("Jay");
console.log(friends); // result: ['Michael', 'Steven', 'Peter', 'Jay']

const friends2 = ["Michael", "Steven", "Peter"];

// storing the result of the push method, returns the array's length
const newLength = friends2.push("Jay");
console.log(newLength); // result: 4

/////////////////////////

// unshift method

const friends3 = ["Michael", "Steven", "Peter"];

// unshift, adds to the beginning of an array
friends3.unshift("John");
console.log(friends3); // result: ['John', 'Michael', 'Steven', 'Peter']

const friends4 = ["Michael", "Steven", "Peter"];

// storing the result of the unshift method, returns the array's length
const newLength2 = friends4.unshift("John");
console.log(newLength2); // result: 4

//////////////////////////////////////////////////

// 02. Removing elements:
// pop method

const friends5 = ["Michael", "Steven", "Peter"];

// pop, removes the last element of an array
friends5.pop();
console.log(friends5); // result: ['Michael', 'Steven']

const friends6 = ["Michael", "Steven", "Peter"];

// storing the result of the pop method, returns the removed element
const popped = friends6.pop();
console.log(popped); // result: Peter

/////////////////////////

// shift method

const friends7 = ["Michael", "Steven", "Peter"];

// shift, removes the first element of an array
friends7.shift();
console.log(friends7); // result: ['Steven', 'Peter']

const friends8 = ["Michael", "Steven", "Peter"];

// storing the result of the shift method, returns the removed element
const shifted = friends8.shift();
console.log(shifted); // result: Michael

//////////////////////////////////////////////////

// 03. Positioning:
// indexOf method

const friends9 = ["Michael", "Steven", "Peter"];

console.log(friends9.indexOf("Steven")); // result: 1
console.log(friends9.indexOf("nonexistent")); // result: -1

/////////////////////////

// includes method

const friends10 = ["Michael", "Steven", "Peter"];

console.log(friends10.includes("Steven")); // result: true
console.log(friends10.includes("nonexistent")); // result: false

const numbers = [23];

// includes uses strict equality check
console.log(numbers.includes("23")); // result: false
console.log(numbers.includes(23)); // result: true
