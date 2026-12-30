import { ask } from "../../helpers/ask.js";

const total = Number(ask("Seconds: "));

const seconds = total % 60;
const totalMinutes = (total - seconds) / 60;
const minutes = totalMinutes % 60;
const hours = (totalMinutes - minutes) / 60;

console.log("Hours: " + hours);
console.log("Minutes: " + minutes);
console.log("Seconds: " + seconds);
