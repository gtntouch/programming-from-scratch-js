import { ask } from "../../helpers/ask.js";

const points = Number(ask("Points: "));

if (points >= 90) {
  console.log("A");
} else if (points >= 75) {
  console.log("B");
} else if (points >= 50) {
  console.log("C");
} else {
  console.log("F");
}
