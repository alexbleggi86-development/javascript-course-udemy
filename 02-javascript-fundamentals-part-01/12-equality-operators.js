// equality operators: == vs. ===

// - loose equality operator (==)
// the loose equality operator performs type coercion.

const age = 25;
if (age == "25") console.log("loose"); // result: loose

// - strict equality operator (===)
// the strict equality operator doesn't perform type coercion.

const age2 = "25";
if (age2 === 25) console.log("strict"); // result: nothing is logged

// - always use === (and !==) by default, avoid == (and !=)
