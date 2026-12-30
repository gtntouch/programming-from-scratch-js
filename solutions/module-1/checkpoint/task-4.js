import { ask } from "../../helpers/ask.js";

const month = Number(ask("Number of the month: "));

switch (month) {
  case 2:
    console.log("Days: 28");
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    console.log("Days: 30");
    break;
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("Days: 31");
    break;
  default:
    console.log("There is no such month.");
}
