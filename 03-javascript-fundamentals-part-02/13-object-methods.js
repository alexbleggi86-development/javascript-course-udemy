"use strict";

const john = {
  firstName: "John",
  lastName: "Doe",
  birthYear: 1986,
  job: "teacher",
  friends: ["Michael", "Steven", "Peter"],
  hasDriverLicense: true,
  calcAge: function (birthYear) {
    return 2026 - birthYear;
  },
};

console.log(john.calcAge(1986)); // result: 40
console.log(john["calcAge"](1986)); // result: 40

//////////////////////////////////////////////////

// 'this' keyword
// - inside a method, 'this' is the object calling the method: john2.calcAge() -> this = john2

const john2 = {
  firstName: "John",
  lastName: "Doe",
  birthYear: 1986,
  job: "teacher",
  friends: ["Michael", "Steven", "Peter"],
  hasDriverLicense: true,
  calcAge: function () {
    // storing age in a new property
    this.age = 2026 - this.birthYear;
    // good practice to also return it
    return this.age;
  },
};

john2.calcAge();
console.log(john2.age); // result: 40
