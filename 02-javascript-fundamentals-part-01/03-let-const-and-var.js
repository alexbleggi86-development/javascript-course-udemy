// let, const and var

// let
// 'let' is used for values that can change (can be reassigned)
let number = 25;
number = 26;

// 'let' can be declared without a value (it will be undefined until assigned)
let number2;
number2 = 25;

// const
// 'const' cannot be reassigned. use 'const' by default, and 'let' only when the value needs to change
const number3 = 25;
// number3 = 26; // TypeError: Assignment to constant variable.

// 'const' must be initialized with a value
// const number4; // SyntaxError: Missing initializer in const declaration

// var
// the old way (before ES6) — should be avoided, use let or const instead
// 'var' works like 'let' (can be reassigned), but it is function-scoped instead of block-scoped (covered later)
var number5 = 25;
number5 = 26;
