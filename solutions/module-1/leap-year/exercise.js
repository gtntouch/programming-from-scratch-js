import { ask } from "../../helpers/ask.js";

const year = Number(ask("Year: "));

const dividesBy4 = year % 4 === 0;
const dividesBy100 = year % 100 === 0;
const dividesBy400 = year % 400 === 0;

console.log((dividesBy4 && !dividesBy100) || dividesBy400);
