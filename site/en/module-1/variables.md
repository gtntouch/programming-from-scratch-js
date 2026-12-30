# 1.3 Variables

**Goal:** store values under a name, change them, and choose names that explain themselves.

## Why variables

This program prints a price three times:

```js
console.log("Child:", 12);
console.log("Adult:", 12);
console.log("Senior:", 12);
```

If the price changes, you have to find and change every `12`. And someone who reads the code has to guess what the number means. A
[variable](/en/glossary#variable) solves both problems. It is a name for a stored value:

```js
const price = 12;

console.log("Child:", price);
console.log("Adult:", price);
console.log("Senior:", price);
```

Now the price is in one place, and it has a name. Notice that `price` has no quotes. `"price"` would be a string, the text
*price*. Without quotes it is the name of the variable, and Node uses the value stored under that name.

## Creating a variable

```js
const price = 12;
```

To create a variable is to [declare](/en/glossary#declare) it. This statement has four parts:

- `const` says "I am creating a variable".
- `price` is its name.
- `=` stores a value in it. This is called [assignment](/en/glossary#assignment).
- `12` is the value.

Read `=` as "gets": *price gets 12*. It is not the "equals" of mathematics. It is an instruction: take the value on the **right** and store it under the
name on the **left**.

A word such as `const`, which has a fixed meaning in the language, is a [keyword](/en/glossary#keyword).

## `const` and `let`

There are two keywords for creating variables:

- `const` creates a variable that always keeps its first value. It is short for *constant*.
- `let` creates a variable that can get a new value later.

```js
let score = 0;
console.log(score);

score = 10;
console.log(score);

score = 25;
console.log(score);
```

```text
0
10
25
```

`let` appears only once, when the variable is created. After that you use the name alone. A variable holds one value at a time: when `score` gets `10`, the
`0` is gone.

**Use `const` unless you know that the value has to change.** Then a reader knows at once which values stay the same, and Node warns
you if you change one by mistake.

## Example: follow the values

What does this program print? Follow it on paper, and write down the value of each variable after every line.

```js
let a = 5;
let b = a;
a = 7;
console.log(a, b);
```

| After the line | `a` | `b` |
| --- | --- | --- |
| `let a = 5;` | 5 | |
| `let b = a;` | 5 | 5 |
| `a = 7;` | 7 | 5 |

It prints `7 5`. The second line copies the *value* that `a` has at that moment. It does not tie the two variables together, so `b`
stays the same when `a` changes.

A table like this one is the best tool you have when a program does something you do not expect.

## Names

The rules of the language:

- A name can contain letters, digits, `_` and `$`. It cannot contain spaces or hyphens.
- It cannot begin with a digit.
- It cannot be a keyword such as `const`.
- Capital letters count: `price` and `Price` are two different names.

The habits of programmers:

- When a name has several words, each word after the first begins with a capital letter: `ticketPrice`, `numberOfGuests`. This is called
  [camel case](/en/glossary#camel-case), because of the humps in the middle.
- A name says **what the value means**: `ticketPrice` is better than `x`, `p` or `data2`.
- Names are in English, so that programmers everywhere can read them.

## Messages you will meet

```js
const price = 12;
price = 15;
```

```text
TypeError: Assignment to constant variable.
```

You tried to change a `const`. Either use `let` or do not change the value.

```text
SyntaxError: Identifier 'price' has already been declared
```

There are two declarations of `price`. To change a value, leave out `let`. *Identifier* is another word for a name.

```text
ReferenceError: price is not defined
```

There is no variable with this name. Check the spelling and the capital letters.

```text
ReferenceError: Cannot access 'price' before initialization
```

You used the variable above the line that creates it. Statements are executed from top to bottom.

## Exercises

Use `module-1/practice` for the first four.

1. **Predict.** What does this program print? Make a table first.

   ```js
   let x = 1;
   let y = 2;
   x = y;
   y = 3;
   console.log(x, y);
   ```

2. **Run.** Try it in a file `table.js`.

   ::: details Answer
   `2 3`. `x` gets the value that `y` has on the third line, which is 2.
   :::

3. **Fix.** This program has three mistakes. Correct one at a time.

   ```js
   const city name = "Lviv";
   const guests = 4;
   guests = 5;
   console.log(cityName, Guests);
   ```

   ::: details Answer
   Line 1: a name cannot contain a space, so write `cityName`. The message, `Missing initializer in const
   declaration`, does not say so directly: Node takes `city` as the name and expects `=` after it. Line 2: `guests` changes later, so it needs `let`. Line 4: `guests`
   has a small letter.
   :::

4. **Write.** Create `profile.js`. Store a name, an age, a city and whether the person has a pet in four variables. Choose `const` or `let` for each. Print them with
   labels. Then let a year pass: change the age and print it again.
5. **Rename.** What could better names be for these variables?

   ```js
   const n = "Ada";
   const number2 = 3;
   const thing = true;
   ```

   ::: details Answer
   It depends on what the values mean, and that is exactly the problem: you cannot tell. Perhaps `firstName`, `numberOfTickets` and
   `isStudent`. Names of booleans often begin with `is` or `has`.
   :::

6. **Write:** `module-1/swap`
