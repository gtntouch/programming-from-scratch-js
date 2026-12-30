import { ask } from "../../helpers/ask.js";

const first = Number(ask("First number: "));
const second = Number(ask("Second number: "));

const sum = first + second;
console.log("Sum: " + sum);
