import { ask } from "../../helpers/ask.js";

const name = ask("What is your name? ");
const city = ask("Where do you live? ");

console.log("Hello, " + name + " from " + city + "!");
