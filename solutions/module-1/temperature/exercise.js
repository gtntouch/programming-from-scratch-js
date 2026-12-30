import { ask } from "../../helpers/ask.js";

const celsius = Number(ask("Temperature in Celsius: "));
const fahrenheit = (celsius * 9) / 5 + 32;

console.log("In Fahrenheit: " + fahrenheit);
