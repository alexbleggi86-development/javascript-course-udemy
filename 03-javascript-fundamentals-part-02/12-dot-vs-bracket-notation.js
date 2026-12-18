"use strict";

const john = {
  firstName: "John",
  lastName: "Doe",
  age: 2026 - 1986,
  job: "teacher",
  friends: ["Michael", "Steven", "Peter"],
};

console.log(john.firstName); // result: John
console.log(john["firstName"]); // result: John

// adding properties to the object

john.location = "Brazil";
john["twitter"] = "@john";

console.log(john);

// result:
// {
//   firstName: 'John',
//   lastName: 'Doe',
//   age: 40,
//   job: 'teacher',
//   friends: ['Michael', 'Steven', 'Peter'],
//   location: 'Brazil',
//   twitter: '@john'
// }
