# 1.8 Conditions: `if`, `else`, `switch`

**Goal:** make a program do different things in different situations.

This is the longest lesson of the module. Plan at least two sittings: `if` and `else` in the first, the rest in the second.

## `if`

Until now every statement was executed. With `if`, some are executed only when a [condition](/en/glossary#condition) is true:

```js
const age = 15;

if (age < 18) {
  console.log("You need a parent's permission.");
}
console.log("Welcome!");
```

```text
You need a parent's permission.
Welcome!
```

- The condition is in round brackets. It is an expression that gives `true` or `false`.
- The curly brackets `{ }` hold the statements that depend on it. Such a group is called a [block](/en/glossary#block).
- If the condition is `false`, Node skips the block and continues after the closing `}`.
- `console.log("Welcome!")` is outside the block, so it is always executed.

The statements inside a block begin two spaces further to the right. This is called [indentation](/en/glossary#indentation). Node does not need it, but
people do: it shows at a glance what belongs to the `if`. In VS Code, press Tab to add it.

There is **no semicolon** after `if (...)` or after `}`.

## `else`

`else` adds a second block for the opposite case. Exactly one of the two is executed:

```js
const age = 20;

if (age < 18) {
  console.log("Child ticket");
} else {
  console.log("Adult ticket");
}
```

```text
Adult ticket
```

`else` has no condition of its own. It means "in all other cases".

## `else if`

With `else if` you can choose between more than two cases:

```js
const temperature = 12;

if (temperature >= 25) {
  console.log("Hot");
} else if (temperature >= 15) {
  console.log("Warm");
} else if (temperature >= 5) {
  console.log("Cool");
} else {
  console.log("Cold");
}
```

```text
Cool
```

Node checks the conditions from top to bottom, and executes the block of the **first** one that is true. It skips the rest, even if another condition would be
true as well. Therefore:

- **The order matters.** If `temperature >= 5` came first, 30 degrees would be "Cool".
- **You do not have to repeat yourself.** `temperature >= 15` is checked only if the temperature is below 25, so you need not write
  `temperature >= 15 && temperature < 25`.

Compare that with several separate `if` statements. There Node checks every one, and several blocks may be executed. Use `else if` when only one of the cases can
be right, and separate `if` statements when the questions have nothing to do with each other.

## Variables and blocks

A variable that you declare inside a block exists only inside that block:

```js
const age = 20;

if (age < 18) {
  const price = 8;
} else {
  const price = 12;
}
console.log(price);
```

```text
ReferenceError: price is not defined
```

If you need the value afterwards, declare the variable **before** the `if`, and assign to it inside:

```js
const age = 20;
let price;

if (age < 18) {
  price = 8;
} else {
  price = 12;
}
console.log(price);
```

```text
12
```

## Example: checking the input

Users make typing mistakes. A good program notices them instead of printing `NaN`:

```js
import { ask } from "../../helpers/ask.js";

const answer = ask("How many tickets? ");
const tickets = Number(answer);

if (answer === "" || Number.isNaN(tickets)) {
  console.log("Please type a number.");
} else if (tickets < 1 || tickets % 1 !== 0) {
  console.log("Please type a whole number, 1 or more.");
} else {
  console.log("Total: " + tickets * 12);
}
```

```text
How many tickets? two
Please type a number.
```

- The checks come first. The calculation is in the last block, so it is reached only if everything is all right.
- The empty answer needs a check of its own, because `Number("")` is 0.
- `tickets % 1` is what remains after the whole part, for example 0.5 for 2.5. For whole numbers it is 0.

How many different answers do you need to try all the blocks? At least three. Try them, and the boundary values 0 and 1 too.

## A condition inside a condition

A block can contain any statements, including another `if`:

```js
const age = 30;
const isMember = true;

if (age >= 18) {
  if (isMember) {
    console.log("Member price");
  } else {
    console.log("Full price");
  }
} else {
  console.log("Child price");
}
```

```text
Member price
```

Use this when the second question makes sense only after the first. But every level makes the code harder to read. If you have more than two, look for a simpler
way: `&&` or `else if` often helps.

Note `if (isMember)`. The variable is already a boolean, so you do not need `isMember === true`. For the opposite, write `if (!isMember)`.

## Conditions that are not booleans

What if the condition is not a boolean? Then JavaScript converts it. These values count as `false`, and they are called [falsy](/en/glossary#falsy):

`false`, `0`, `""`, `undefined`, `null`, `NaN`

Practically every other value counts as `true` and is [truthy](/en/glossary#truthy), including `"0"`, `"false"` and every other string that is not empty.

Now you can see what is wrong here:

```js
const day = "mon";

if (day === "sat" || "sun") {
  console.log("Weekend!");
}
```

```text
Weekend!
```

On a Monday! `day === "sat"` is `false`. But then comes `"sun"`, and that is not a question. It is a string that is not empty, so it is truthy, and the condition is always
true. Write `day === "sat" || day === "sun"`.

In your own code, write full comparisons: `name === ""` says more than `!name`.

## `switch`

When you compare **one value with a list of fixed values**, `switch` can be easier to read than a long chain of `else if`:

```js
const day = "sat";

switch (day) {
  case "fri":
    console.log("Open until 23:00");
    break;
  case "sat":
  case "sun":
    console.log("Open until midnight");
    break;
  default:
    console.log("Open until 21:00");
}
```

```text
Open until midnight
```

- Node looks for the `case` whose value is equal to the one in the brackets. It compares like `===`.
- `break` ends the `switch`. Node continues after the closing `}`.
- Two `case` lines one after another share the same statements.
- `default` is used when nothing fits, like `else`.

**Do not forget `break`.** Without it, Node simply goes on into the next `case`, without checking its value:

```js
const size = "small";

switch (size) {
  case "small":
    console.log("Price: 2");
  case "large":
    console.log("Price: 3");
}
```

```text
Price: 2
Price: 3
```

`switch` cannot express conditions such as "greater than 10". For those you need `if`.

## Common mistakes

| Mistake | What happens |
| --- | --- |
| `if (age = 18)` | It stores 18 instead of comparing. With `const` you get an error message, with `let` the condition is always true. |
| `if (age > 18);` | The semicolon ends the `if`. The block after it is always executed. |
| `else (age < 18) {` | `else` cannot have a condition. You mean `else if`. |
| A missing `}` | `SyntaxError: Unexpected end of input`. The indentation helps you to find the place. |

## Exercises

Use `module-1/practice` for the first six.

1. **Predict.** What does the program print if `points` is 80? And if it is 50, or 10?

   ```js
   const points = 80;

   if (points > 50) {
     console.log("Passed");
   }
   if (points > 75) {
     console.log("Very good");
   } else {
     console.log("Keep going");
   }
   console.log("Done");
   ```

2. **Run.** Try all three values in a file `points.js`.

   ::: details Answer
   For 80: `Passed`, `Very good`, `Done`. For 50: `Keep going`, `Done`, because 50 is not *greater* than 50. For 10: `Keep going`, `Done`. The `else` belongs only to
   the second `if`.
   :::

3. **Fix.** This program has two mistakes. The first one you will see stops it from starting. After you correct it, the program says
   "Good morning" at any time of day.

   ```js
   let hour = 20;

   if (hour = 8) {
     console.log("Good morning");
   } else (hour >= 18) {
     console.log("Good evening");
   }
   ```

   It should say "Good morning" before 12, "Good evening" from 18 on, and "Good afternoon" in between.

   ::: details Answer
   ```js
   const hour = 20;

   if (hour < 12) {
     console.log("Good morning");
   } else if (hour >= 18) {
     console.log("Good evening");
   } else {
     console.log("Good afternoon");
   }
   ```

   The mistakes were `else` with a condition, which gives a `SyntaxError`, and `=` instead of a comparison, which gives no message at all.
   :::

4. **Modify.** Change the program from the last exercise so that it asks the user for the hour. If the hour is not a number from 0 to 23, print a message.
5. **Write.** Create `even-or-odd.js`: ask for a whole number, and say whether it is even or odd.
6. **Write.** Create `season.js`: ask for the number of a month, and print the season. Use `switch`. What does your program do with 13?
7. **Fix:** `module-1/grade`
8. **Write:** `module-1/largest-of-three`
9. **Write:** `module-1/calculator`
