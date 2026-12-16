"use strict";

function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  console.log(`Processing juice with ${apples} apples and ${oranges} oranges.`);

  const applePieces = cutFruitPieces(apples);
  const orangePieces = cutFruitPieces(oranges);

  const juice = `Juice with ${applePieces} pieces of apples and ${orangePieces} pieces of oranges.`;
  return juice;
}

fruitProcessor(2, 3);
// result:
// Processing juice with 2 apples and 3 oranges.
// Juice with 8 pieces of apples and 12 pieces of oranges.
