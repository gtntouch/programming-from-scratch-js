import { ask } from "../../helpers/ask.js";

const height = Number(ask("Height in cm: "));
const age = Number(ask("Age: "));
const withAdult = ask("Is an adult with you (yes/no)? ") === "yes";

const canRide = height >= 140 && (age >= 10 || withAdult);
console.log(canRide);
