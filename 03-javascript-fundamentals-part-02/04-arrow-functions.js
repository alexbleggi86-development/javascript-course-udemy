"use strict";

// Arrow Functions are function expressions.

// no parameter and just a return
const calcAge = () => console.log("arrow function.");

// one parameter and just a return
const calcAge2 = (birthYear) => 2026 - birthYear;

// multiple parameters and just a return
const calcAge3 = (currentYear, birthYear) => currentYear - birthYear;

// multiple parameters and a function body
const calcAge4 = (currentYear, birthYear) => {
  return currentYear - birthYear;
};
