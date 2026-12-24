"use strict";

// Given an array of forecasted maximum temperatures, the thermometer displays a string with the given temperatures. Example: [17, 21, 23] will print "... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ..."

// Tasks:
// 1. Create a function 'printForecast' which takes in an array 'arr' and logs a string like the above to the console. Try it with both test datasets.
// 2. Use the problem-solving framework: Understand the problem and break it up into sub-problems!

// Data:
// - Data 1: [17, 21, 23]
// - Data 2: [12, 5, -5, 0, 4]

const data1 = [17, 21, 23];
const data2 = [12, 5, -5, 0, 4];

// 2. problem-solving framework
// 1) understanding the problem:
// - array transformed into a string, separated by "..."
// - what is the X days? the index + 1
// 2) breaking up into sub-problems:
// - transform the array into a string
// - transform each element into a string with ºC
// - the string needs to contain the day (index + 1)
// - add "..." between the elements and at the start and end of the string

// first manual attempt, before writing the function:
// console.log(`... ${data1[0]}ºC ... ${data1[1]}ºC ... ${data1[2]}ºC ...`);

// 1.
const printForecast = function (arr) {
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    str += `${arr[i]}ºC in ${i + 1} days ... `;
  }
  console.log("... " + str);
};

printForecast(data1); // result: ... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ...
printForecast(data2); // result: ... 12ºC in 1 days ... 5ºC in 2 days ... -5ºC in 3 days ... 0ºC in 4 days ... 4ºC in 5 days ...
