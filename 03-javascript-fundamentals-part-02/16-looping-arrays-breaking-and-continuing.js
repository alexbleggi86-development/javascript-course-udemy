"use strict";

const friends = ["Michael", "Steven", "Peter"];

for (let i = 0; i < friends.length; i++) {
  console.log(friends[i]);
}

// result:
// Michael
// Steven
// Peter

const friends2 = ["Michael", "Steven", "Peter"];

const types = [];
for (let i = 0; i < friends2.length; i++) {
  types[i] = typeof friends2[i];
  // or
  // types.push(typeof friends2[i]);
}

console.log(types); // result: ['string', 'string', 'string']

//////////////////////////////////////////////////

// continue
// continue skips the rest of the current iteration and goes to the next one

const john = ["Doe", 40];

for (let i = 0; i < john.length; i++) {
  if (typeof john[i] !== "string") continue;

  console.log(john[i]);
}

// result: Doe

//////////////////////////////////////////////////

// break
// break stops the whole loop immediately

const john2 = ["Doe", 40, "teacher"];

for (let i = 0; i < john2.length; i++) {
  if (typeof john2[i] === "number") break;

  console.log(john2[i]);
}

// result: Doe
