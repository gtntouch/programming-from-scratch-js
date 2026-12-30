import { ask } from "../../helpers/ask.js";

const a = Number(ask("First length: "));
const b = Number(ask("Second length: "));
const c = Number(ask("Third length: "));

console.log(a + b > c && a + c > b && b + c > a);
