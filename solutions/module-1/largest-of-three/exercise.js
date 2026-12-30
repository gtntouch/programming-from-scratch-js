import { ask } from "../../helpers/ask.js";

const first = Number(ask("First number: "));
const second = Number(ask("Second number: "));
const third = Number(ask("Third number: "));

let largest = first;
if (second > largest) {
  largest = second;
}
if (third > largest) {
  largest = third;
}

console.log("Largest: " + largest);
