import { ask } from "../../helpers/ask.js";

const hours = Number(ask("Hours: "));
const livesHere = ask("Do you live in this street (yes/no)? ") === "yes";

if (Number.isNaN(hours) || hours < 0 || hours > 24) {
  console.log("Please give the hours as a number that is possible for one day.");
} else {
  let price;
  if (hours <= 1) {
    price = 0;
  } else if (hours <= 5) {
    price = (hours - 1) * 3;
  } else {
    price = 15;
  }

  if (livesHere) {
    price = price / 2;
  }
  console.log("Price: " + price);
}
