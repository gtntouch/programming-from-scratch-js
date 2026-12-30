import { ask } from "../../helpers/ask.js";

const ageAnswer = ask("How old are you? ");
const day = ask("Which day (mon, tue, wed, thu, fri, sat, sun)? ");
const student = ask("Do you have a student card (yes/no)? ");

const age = Number(ageAnswer);
const ageIsWrong = ageAnswer === "" || Number.isNaN(age) || age < 0 || age > 120;

// How much the day changes the price of a paid ticket.
let dayChange = 0;
let dayIsWrong = false;
switch (day) {
  case "mon":
  case "wed":
  case "thu":
  case "fri":
    break;
  case "tue":
    dayChange = -2;
    break;
  case "sat":
  case "sun":
    dayChange = 3;
    break;
  default:
    dayIsWrong = true;
}

if (ageIsWrong) {
  console.log("Please give your age as a number that makes sense.");
} else if (dayIsWrong) {
  console.log("I do not know this day. Please use the short names, such as mon.");
} else if (student !== "yes" && student !== "no") {
  console.log("Please answer the question about the student card with yes or no.");
} else {
  let price;
  if (age < 4) {
    price = 0;
  } else if (age < 16) {
    price = 8;
  } else if (age >= 65) {
    price = 9;
  } else if (student === "yes") {
    price = 10;
  } else {
    price = 12;
  }

  if (price > 0) {
    price += dayChange;
  }
  console.log("Your ticket costs " + price);
}
