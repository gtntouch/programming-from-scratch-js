import { ask } from "../../helpers/ask.js";

const first = Number(ask("Weight of the first parcel, in kg: "));
const second = Number(ask("Weight of the second parcel, in kg: "));

const cost = 5 + (first + second) * 3;
console.log("Cost: " + cost);
