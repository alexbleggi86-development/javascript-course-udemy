"use strict";

// while loop
// - it only has a condition: the counter (if any) is created before and updated inside the loop
// - use it when you don't know in advance how many iterations there will be (like the dice)
// - use for when you know the number of iterations (like looping an array)

let repetition = 1;
while (repetition <= 10) {
  console.log(repetition);

  repetition++;
}

// result:
// 1
// ...
// 10

let dice = Math.trunc(Math.random() * 6) + 1; // random integer from 1 to 6
while (dice !== 6) {
  console.log(dice);
  dice = Math.trunc(Math.random() * 6) + 1;

  if (dice === 6) console.log("loop ended...");
}

// result (random, changes on every run):
// 2
// 4
// 3
// loop ended...
// if the first roll is already 6, the loop doesn't run at all and nothing is logged
