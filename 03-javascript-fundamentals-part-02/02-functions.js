"use strict";

function logger() {
  // function body
  console.log("function");
}

// function call
logger(); // result: function

// function parameters
function logName(name) {
  console.log(name);
}

// function arguments (value)
logName("John"); // result: John

// return: sends a value back out of the function, so it can be stored in a variable
function getName(name) {
  return name;
}

const john = getName("John");
console.log(john); // result: John
