# 1.6 Type conversion and special values

**Goal:** turn strings into numbers, and recognise the values that mean "something is missing" or "something went wrong".

## The problem

```js
import { ask } from "../../helpers/ask.js";

const price = ask("Price: ");
const delivery = ask("Delivery: ");
console.log("Total: " + (price + delivery));
```

```text
Price: 20
Delivery: 5
Total: 205
```

The brackets are right, and still the result is wrong. `ask` gives strings, and `+` joins strings: `"20" + "5"` is `"205"`.

## Number()

`Number(...)` takes a value and gives you a number. To change a value into another type is called
[type conversion](/en/glossary#type-conversion).

```js
console.log(Number("20") + Number("5"));
console.log(Number("3.5"));
console.log(Number("  7  "));
```

```text
25
3.5
7
```

The best moment to convert is **at once, when the answer arrives**. Then the rest of the program works with real numbers:

```js
import { ask } from "../../helpers/ask.js";

const price = Number(ask("Price: "));
const delivery = Number(ask("Delivery: "));
console.log("Total: " + (price + delivery));
```

```text
Price: 20
Delivery: 5
Total: 25
```

Read `Number(ask("Price: "))` from the inside out: first `ask` gets the text, then `Number` converts it, then `const price =` stores the number.

`Number` does not change the original value. It gives you a new one, so you have to store it or use it:

```js
let answer = "20";
Number(answer);
console.log(typeof answer);
answer = Number(answer);
console.log(typeof answer);
```

```text
string
number
```

In the other direction, `String(20)` gives `"20"`. You need it less often, because `+` with a string does the same.

## NaN: not a number

What if the text is not a number?

```js
console.log(Number("twenty"));
console.log(Number("20 euros"));
console.log(Number("3,5"));
```

```text
NaN
NaN
NaN
```

[NaN](/en/glossary#nan) is short for *not a number*. You get it when a conversion or a calculation has no sensible result. It has two unpleasant
habits:

- **It gives no error message.** The program carries on.
- **It spreads.** Every calculation with `NaN` gives `NaN` again.

```js
const price = Number("twenty");
const total = price * 3 + 10;
console.log("Total: " + total);
```

```text
Total: NaN
```

When you see `NaN` in the output, go **back** through the program, to the first place where it could have appeared. It is usually a conversion.

To find out whether a value is `NaN`, use `Number.isNaN(...)`. It gives a boolean:

```js
console.log(Number.isNaN(Number("twenty")));
console.log(Number.isNaN(Number("20")));
```

```text
true
false
```

One case is a trap: **the empty string becomes 0**, not `NaN`.

```js
console.log(Number(""));
```

```text
0
```

So a user who only presses Enter has "typed" a zero. In lesson 1.8 you will learn how to deal with that.

## undefined and null

Two more special values both mean "nothing here":

- [undefined](/en/glossary#undefined) means that no value has been given yet. JavaScript itself uses it.
- [null](/en/glossary#null) means "empty on purpose". A programmer writes it to show that there is no value.

```js
let winner;
console.log(winner);

let secondPrize = null;
console.log(secondPrize);
```

```text
undefined
null
```

`let winner;` declares a variable without giving it a value. This is possible with `let`, but not with `const`.

You will not need `null` much in this module. But you should recognise `undefined` in your output: it almost always means that a variable never got its value.

Do not mix up these four:

| Value | Meaning | Type |
| --- | --- | --- |
| `0` | the number zero | number |
| `""` | a text without characters | string |
| `undefined` | no value yet | undefined |
| `null` | no value, on purpose | object |

`typeof null` really does give `"object"`, the name of a type you will meet in Module 5. It is an old mistake in the language that was never corrected, because too many programs depend on it. The type of
`NaN` is `"number"`, strange as it sounds.

## Automatic conversion

JavaScript often converts types without being asked:

```js
console.log("20" + 5);
console.log("20" - 5);
console.log("20" * "5");
```

```text
205
15
100
```

`+` with a string joins. The other arithmetic operators have no meaning for strings, so JavaScript turns the strings into numbers. That is why a program
can seem to work without `Number()` until the day you add a `+`.

Do not rely on it. Convert yourself, and the code says what you mean.

## Example: a trip

```js
import { ask } from "../../helpers/ask.js";

const distance = Number(ask("Distance in km: "));
const people = Number(ask("Number of people: "));

const pricePerKm = 2;
const total = distance * pricePerKm;
const share = total / people;

console.log("Total: " + total);
console.log("Each person pays " + share);
```

```text
Distance in km: 30
Number of people: 4
Total: 60
Each person pays 15
```

Try it with other answers: `thirty`, an empty answer, 0 people. Dividing by zero gives no error message either. The result is `Infinity`, or `NaN` if
the total is 0 as well.

## Exercises

Use `module-1/practice` for the first five.

1. **Predict.** What are the values?

   ```js
   console.log("7" + 1);
   console.log(Number("7") + 1);
   console.log("7" - 1);
   console.log(Number("seven") + 1);
   console.log(Number("") + 1);
   ```

2. **Run.** Try it in a file `convert.js`.

   ::: details Answer
   `71`, `8`, `6`, `NaN` and `1`.
   :::

3. **Predict, then run.** What does this print?

   ```js
   let total;
   console.log(total);
   console.log(total + 5);
   ```

   ::: details Answer
   `undefined` and `NaN`. The variable has no value yet, so there is no sensible result.
   :::

4. **Fix.** The program should say how old the user will be next year. If you type `20`, it says 201. Correct it.

   ```js
   import { ask } from "../../helpers/ask.js";

   const age = ask("How old are you? ");
   console.log("Next year you will be " + (age + 1));
   ```

   ::: details Answer
   `const age = Number(ask("How old are you? "));`
   :::

5. **Modify.** Add a question to the program about the trip: how much does one kilometre cost?
6. **Fix:** `module-1/sum-of-two`
7. **Write:** `module-1/temperature`
