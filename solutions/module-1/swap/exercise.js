let left = "tea";
let right = "coffee";

const oldLeft = left;
left = right;
right = oldLeft;

console.log(left);
console.log(right);
