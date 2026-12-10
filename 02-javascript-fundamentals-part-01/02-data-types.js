// data types

// - 7 primitive data types: number, string, boolean, undefined, null, symbol, bigint
// - in javascript, the value has a type, not the variable
// - a variable just stores a value (of any type)
// - javascript has dynamic typing: we don't declare types, the type is determined automatically from the value, and a variable can later hold a value of another type

// number, string and boolean:
console.log(typeof true); // result: boolean
console.log(typeof 25); // result: number
console.log(typeof "true"); // result: string

// undefined
// undefined is both the value and the type.
let firstName;
console.log(firstName); // result: undefined
console.log(typeof firstName); // result: undefined

// null
// null is both the value and the type.
let secondName = null;
console.log(secondName); // result: null
console.log(typeof secondName); // result: object (a known bug in the language)

// dynamic typing
let javascript = true;
console.log(typeof javascript); // result: boolean

javascript = "true";
console.log(typeof javascript); // result: string
