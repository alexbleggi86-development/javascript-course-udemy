"use strict";

// arrays: a data structure to store multiple values in one variable
// - indexes start at 0: array[0] is the first item
// - array.length is the number of items, so array[array.length - 1] is the last item
// - an array can hold values of any type, even other arrays

const friends = ["Michael", "Steven", "Peter"];
const years = new Array(1990, 1991, 1992);

//////////////////////////////////////////////////

const friends2 = ["Michael", "Steven", "Peter"];

console.log(friends2[1]); // result: Steven
console.log(friends2.length); // result: 3
console.log(friends2[friends2.length - 1]); // result: Peter

//////////////////////////////////////////////////

const friends3 = ["Michael", "Steven", "Peter"];

friends3[2] = "Jay";
console.log(friends3); // result: [Michael, Steven, Jay];
// friends3 = ["Bob", "Alice"]; // TypeError: Assignment to constant variable

//////////////////////////////////////////////////

const friends4 = ["Michael", "Steven", "Peter"];

const lastName = "Doe";
const john = ["john", lastName, 2021 - 1986, "teacher", friends4];
console.log(john); // result: ['john', 'Doe', 35, 'teacher', ['Michael', 'Steven', 'Peter']]

//////////////////////////////////////////////////

const years2 = [1990, 1991, 1992];

const calcAge = function (birthYear) {
  return 2021 - birthYear;
};

const age1 = calcAge(years2[0]);
const age2 = calcAge(years2[1]);
const age3 = calcAge(years2[years2.length - 1]);

const ages = [
  calcAge(years2[0]),
  calcAge(years2[1]),
  calcAge(years2[years2.length - 1]),
];

console.log(ages); // result: [31, 30, 29]
