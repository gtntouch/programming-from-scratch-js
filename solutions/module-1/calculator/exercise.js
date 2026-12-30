import { ask } from "../../helpers/ask.js";

const first = Number(ask("First number: "));
const sign = ask("Operation (+ - * /): ");
const second = Number(ask("Second number: "));

switch (sign) {
  case "+":
    console.log("Result: " + (first + second));
    break;
  case "-":
    console.log("Result: " + (first - second));
    break;
  case "*":
    console.log("Result: " + first * second);
    break;
  case "/":
    if (second === 0) {
      console.log("You cannot divide by zero.");
    } else {
      console.log("Result: " + first / second);
    }
    break;
  default:
    console.log("I do not know this operation.");
}
