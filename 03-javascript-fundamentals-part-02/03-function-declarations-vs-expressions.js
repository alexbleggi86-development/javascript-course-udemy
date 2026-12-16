"use strict";

// function declaration

function calcAge(birthYear) {
  return 2026 - birthYear;
}

const age = calcAge(1986);
console.log(age); // result: 40

//////////////////////////////////////////////////

// function declarations can be called before they are defined (hoisting)

const age2 = calcAge2(1986);
console.log(age2); // result: 40

function calcAge2(birthYear) {
  return 2026 - birthYear;
}

//////////////////////////////////////////////////

// function expression
// in javascript, a function is just a value, so it can be stored in a variable

const calcAge3 = function (birthYear) {
  return 2026 - birthYear;
};

const age3 = calcAge3(1986);
console.log(age3); // result: 40

// function expressions cannot be called before they are defined

const age4 = calcAge4(1986); // ReferenceError: Cannot access 'calcAge4' before initialization
console.log(age4);

const calcAge4 = function (birthYear) {
  return 2026 - birthYear;
};
