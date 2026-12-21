"use strict";

// looping backwards
// - start at the last index (length - 1), go while i >= 0, and decrease with i--

const john = ["Doe", 40, "teacher"];

for (let i = john.length - 1; i >= 0; i--) {
  console.log(john[i]);
}

// result:
// teacher
// 40
// Doe

//////////////////////////////////////////////////

// loops in loops
// - the inner loop runs completely on each iteration of the outer loop
//   (3 exercises x 5 repetitions = 15 repetitions in total)

for (let exercise = 1; exercise < 4; exercise++) {
  console.log("exercise", exercise);

  for (let repetition = 1; repetition < 6; repetition++) {
    console.log("repetition", repetition);
  }
}

// result:
// exercise 1
// repetition 1
// repetition 2
// repetition 3
// repetition 4
// repetition 5
// exercise 2
// repetition 1
// repetition 2
// repetition 3
// repetition 4
// repetition 5
// exercise 3
// repetition 1
// repetition 2
// repetition 3
// repetition 4
// repetition 5
