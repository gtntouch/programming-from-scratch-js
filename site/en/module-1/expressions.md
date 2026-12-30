# 1.4 Expressions and operators

**Goal:** make the program calculate, and know in which order it does so.

## Expressions

An [expression](/en/glossary#expression) is a piece of code that gives a value. `2 + 3` is an expression, and its value is 5. A single value such as `12` is
one too, and so is a variable.

You can write an expression wherever a value is expected:

```js
const price = 12;
const total = price * 3;

console.log(total);
console.log(total + 5);
console.log("Half:", total / 2);
```

```text
36
41
Half: 18
```

Node first works out the value of the expression, and then uses that value. `total` stores 36. It does not remember that 36 came
from `price * 3`.

## Arithmetic operators

An [operator](/en/glossary#operator) is a sign that says what to do with the values around it:

| Operator | Meaning | Example | Value |
| --- | --- | --- | --- |
| `+` | add | `7 + 2` | 9 |
| `-` | subtract | `7 - 2` | 5 |
| `*` | multiply | `7 * 2` | 14 |
| `/` | divide | `7 / 2` | 3.5 |
| `%` | remainder of a division | `7 % 2` | 1 |
| `**` | to the power of | `7 ** 2` | 49 |

## The order of operators

The order is the one you know from school:

1. brackets `( )`
2. `**`
3. `*`, `/` and `%`, from left to right
4. `+` and `-`, from left to right

```js
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log(20 / 2 * 5);
```

```text
14
20
50
```

If you are not sure, use brackets. They cost nothing, and they show the reader what you mean.

## The remainder

The [remainder](/en/glossary#remainder) is what is left when you divide into whole parts. 17 sweets shared among 5 children: each gets 3, and 2 are left over. So `17 % 5` is 2.

`%` has nothing to do with per cent. It is more useful than it looks:

- **Can it be divided?** `n % 5` is 0 when `n` can be divided by 5 without a remainder.
- **Even or odd?** `n % 2` is 0 for even numbers and 1 for odd ones, if they are not negative.
- **What is left over?** 200 minutes are some full hours and `200 % 60`, so 20, minutes.

## Example: boxes

A baker packs 50 rolls into boxes of 12. How many boxes are full, and how many rolls are left?

```js
const rolls = 50;
const boxSize = 12;

const leftOver = rolls % boxSize;
const fullBoxes = (rolls - leftOver) / boxSize;

console.log("Full boxes:", fullBoxes);
console.log("Left over:", leftOver);
```

```text
Full boxes: 4
Left over: 2
```

`50 / 12` alone would give 4.166666666666667. If we take away the remainder first, the division comes out even.

## Joining strings

Between strings, `+` has another meaning: it joins them. This is called [concatenation](/en/glossary#concatenation).

```js
const firstName = "Ada";
const lastName = "Lovelace";

console.log(firstName + lastName);
console.log(firstName + " " + lastName);
```

```text
AdaLovelace
Ada Lovelace
```

`+` adds no spaces of its own. If you want one, it has to be inside the quotes.

If **one side is a string**, JavaScript turns the other side into a string too and joins them:

```js
const tickets = 3;
console.log("Tickets: " + tickets);
```

```text
Tickets: 3
```

That is convenient, but look what happens here:

```js
console.log("Total: " + 2 + 3);
console.log("Total: " + (2 + 3));
```

```text
Total: 23
Total: 5
```

Node works from left to right. `"Total: " + 2` gives the string `"Total: 2"`, and joining 3 to it gives `"Total: 23"`. With the brackets,
the numbers are added first. **Calculate first, then join**: best of all, store the result in a variable and print the variable.

## Changing a variable with its own value

```js
let score = 10;
score = score + 5;
console.log(score);
```

```text
15
```

In mathematics `score = score + 5` makes no sense. In JavaScript it is an instruction: take the value of `score`, add 5, and
store the result in `score`. The right side is always worked out first.

There is a short form for this:

```js
let score = 10;
score += 5;
score -= 2;
score *= 2;
console.log(score);
```

```text
26
```

`score += 5` means the same as `score = score + 5`. The short form works with the other operators too.

## A surprise with decimals

```js
console.log(0.1 + 0.2);
```

```text
0.30000000000000004
```

This is not a mistake in your code. A computer stores numbers with a limited number of digits, and it cannot store some decimals exactly, just as you cannot write 1/3
exactly as 0.333. The difference is tiny, but it can be seen. When you work with money, you can avoid it by calculating in cents: `10 + 20` is
exactly 30.

## Exercises

Use `module-1/practice` for the first five.

1. **Predict.** What are the values?

   ```js
   console.log(10 - 2 * 3);
   console.log((10 - 2) * 3);
   console.log(15 % 4);
   console.log(4 % 15);
   console.log("5" + 5);
   console.log(1 + 2 + "3");
   ```

2. **Run.** Try it in a file `values.js`.

   ::: details Answer
   `4`, `24`, `3`, `4`, `55` and `33`. In the fourth line 15 does not fit into 4 even once, so all of 4 is left over. In the last line
   Node adds 1 and 2 first. Only then does it meet a string.
   :::

3. **Fix.** This program should print `Together: 30`. What does it print, and why?

   ```js
   const adult = 20;
   const child = 10;
   console.log("Together: " + adult + child);
   ```

   ::: details Answer
   It prints `Together: 2010`. Calculate first: `const together = adult + child;`, then print `"Together: " + together`. Brackets work too.
   :::

4. **Modify.** Change the program with the boxes for 100 rolls and boxes of 8. Calculate the answer on paper first.

   ::: details Answer
   12 full boxes, and 4 rolls are left.
   :::

5. **Write.** Create `last-digit.js`. Store a whole number in a variable, and print its last digit. Hint: what is left when you divide by 10?

   ::: details Answer
   ```js
   const number = 2947;
   console.log(number % 10);
   ```
   :::

6. **Fix:** `module-1/average`
7. **Write:** `module-1/time-parts`
