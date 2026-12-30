# 1.2 Numbers, strings, booleans

**Goal:** know the three most common kinds of values, and tell them apart.

## Values and types

A [value](/en/glossary#value) is a piece of information that a program works with: a price, a name, an answer. Every value has a
[type](/en/glossary#type), which says what kind of value it is and what you can do with it. You can multiply prices, but not names.

This lesson introduces three types: number, string and boolean.

## Numbers

A [number](/en/glossary#number) is written without quotes:

```js
console.log(42);
console.log(3.5);
console.log(-10);
```

- Use a **point** for decimals, never a comma: `3.5`, not `3,5`.
- Do not put spaces or commas into long numbers: `1000000`, not `1 000 000`.
- Do not add a unit or a currency sign: `20`, not `20kg`.

## Strings

A [string](/en/glossary#string) is text: any characters, in quotes.

```js
console.log("Hello!");
console.log('Hello!');
console.log("");
```

Double and single quotes both work, as long as the string ends with the same kind that it began with. This course uses double quotes. The last line shows the
**empty string**, a string with no characters in it.

What if the text itself contains a double quote? Node would think that the string ends there. Put a backslash `\` in front of
the quote:

```js
console.log("She said \"hello\" and left.");
console.log("First line\nSecond line");
console.log("C:\\Users\\ada");
```

```text
She said "hello" and left.
First line
Second line
C:\Users\ada
```

The backslash gives the next character a special meaning. Together they are called an [escape sequence](/en/glossary#escape-sequence):

| Written | Printed |
| --- | --- |
| `\"` | a double quote |
| `\n` | a new line |
| `\\` | one backslash |

This is why lesson 0.4 asked you not to use `\` and `"` in your picture.

## Booleans

A [boolean](/en/glossary#boolean) is a value that answers a yes-or-no question. There are only two: `true` and `false`.

```js
console.log(true);
console.log(false);
```

They are written without quotes and in small letters. They do not look useful yet, but from lesson 1.7 on, every decision in your
programs will depend on them.

## Example: what type is it?

The word `typeof` before a value gives you the name of its type:

```js
console.log(typeof 42);
console.log(typeof "42");
console.log(typeof true);
console.log(typeof "true");
```

```text
number
string
boolean
string
```

`42` and `"42"` look alike when they are printed, but they are different values. The first is a number, and you can calculate with it. The second is a text that
happens to consist of two digits. **The quotes decide.**

Mixing up these two is one of the most common mistakes for beginners. Lesson 1.6 is about it.

::: tip Which type should I choose?
Ask yourself whether you would calculate with the value. A price is a number. A phone number is a string: nobody adds two phone
numbers, and a number cannot keep a zero at the start.
:::

## Printing several values

`console.log` accepts several values, separated by commas. It prints them on one line, with a space between them:

```js
console.log("Tickets:", 3, "Paid:", true);
```

```text
Tickets: 3 Paid: true
```

In the terminal, numbers and booleans may be shown in colour when you print them this way. That helps you to see their type.

## Exercises

Use `module-1/practice` for the first four.

1. **Predict.** What is the type of each value?

   ```js
   console.log(typeof -7);
   console.log(typeof "seven");
   console.log(typeof "");
   console.log(typeof "false");
   console.log(typeof false);
   ```

2. **Run.** Try it in a file `types.js`.

   ::: details Answer
   `number`, `string`, `string`, `string`, `boolean`. The empty string is still a string.
   :::

3. **Fix.** Each line has one mistake. Correct them one at a time.

   ```js
   console.log("It's late');
   console.log("My favourite word is "why".");
   console.log(True);
   ```

   ::: details Answer
   Line 1 begins with `"` and ends with `'`: write `"It's late"`. The single quote inside is just an apostrophe. In line 2, the inner quotes need backslashes:
   `"My favourite word is \"why\"."`. Line 3 needs a small letter: `true`.
   :::

4. **Write.** With a single `console.log`, print these three lines exactly as they are:

   ```text
   "To be, or not to be"
   \ William Shakespeare /
   1600
   ```

   ::: details Answer
   ```js
   console.log("\"To be, or not to be\"\n\\ William Shakespeare /\n1600");
   ```
   :::

5. **Modify:** `module-1/three-types`
