const totalMinutes = 500;

const minutes = totalMinutes % 60;
const hours = (totalMinutes - minutes) / 60;

console.log("Hours: " + hours);
console.log("Minutes: " + minutes);
