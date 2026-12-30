# 1.9 Reading error messages

**Goal:** use an error message to find a mistake, and find mistakes that give no message.

You have seen many error messages by now. This lesson puts them in order, so that a new one no longer looks like a wall of text.

## The parts of a message

```js
const price = 12;
const tickets = 3;

console.log("Total: " + price * tikets);
```

Run it, and you get something like this:

```text
file:///Users/ada/js-course/js-exercises/module-1/practice/total.js:4
console.log("Total: " + price * tikets);
                                ^

ReferenceError: tikets is not defined
    at file:///Users/ada/js-course/js-exercises/module-1/practice/total.js:4:33
    at ModuleJob.run (node:internal/modules/esm/module_job:569:25)
    ...

Node.js v24.24.0
```

Read it in this order:

1. **The line with the word `Error`.** Before the colon is the kind of error, here `ReferenceError`. After it is what happened: `tikets is not defined`.
2. **The place.** `total.js:4` means line 4. The code is shown below it, and `^` points to the place. `4:33` means line 4, character 33.
3. **The lines beginning with `at`.** They are called the [stack trace](/en/glossary#stack-trace), and show where Node was when the error happened. For now, only lines
   that name *your* file are interesting. The rest is the inside of Node.

In VS Code, hold Ctrl (Cmd on macOS) and click the path in the terminal. The editor jumps to the line.

## Three kinds of mistakes

### 1. The program does not start

A [SyntaxError](/en/glossary#syntax-error) means that Node cannot read the code: a bracket is missing, a quote, a comma. Node reads the whole file first, so **nothing** is executed, not
even the lines above the mistake.

The place in the message is where Node *noticed* the problem. **The mistake itself is often a little earlier**, sometimes on the line above.

```js
const age = 20;

if (age >= 18) {
  console.log("Adult");
```

```text
SyntaxError: Unexpected end of input
```

Node reports the end of the file, because until then the missing `}` could still have come.

### 2. The program stops in the middle

Node could read the code, but it could not execute one of the statements. Everything before that has been executed already.

- A [ReferenceError](/en/glossary#reference-error) means that you used a name that does not exist, or does not exist yet.
- A [TypeError](/en/glossary#type-error) means that a value cannot be used in this way, for example when you assign to a `const`.

### 3. The program runs, but the result is wrong

There is no message, because every statement was correct JavaScript. Only the result is not what you wanted. Such mistakes are the hardest to find, and the most
dangerous, because you may not even notice them.

A mistake in a program is called a [bug](/en/glossary#bug), and finding and correcting it is called [debugging](/en/glossary#debugging).

## Messages you will meet often

| Message | Look for |
| --- | --- |
| `Invalid or unexpected token` | a missing quote |
| `missing ) after argument list` | a missing `)`, or a missing `+` or comma between two values |
| `Unexpected token '{'` | a missing `)` before it, or `else` with a condition |
| `Unexpected token '}'` | one `}` too many |
| `Unexpected end of input` | a missing `}` |
| `Identifier 'x' has already been declared` | `let` or `const` used twice for the same name |
| `x is not defined` | a spelling mistake, missing quotes, or a variable declared inside a block |
| `Cannot access 'x' before initialization` | a variable used above its declaration |
| `Assignment to constant variable` | a `const` that should be `let` |
| `x is not a function` | a misspelled instruction, such as `console.lgo`; Module 3 explains the word *function* |
| `Cannot find module` | a wrong file name, or the wrong folder |

The words *token* and *argument list* come from the inside of the language. A token is a piece of code, such as a word, a number or a bracket. An argument list is what you write inside the
round brackets of an instruction like `console.log`.

## A method

1. **Read the whole message.** It sounds trivial, but most beginners do not do it.
2. **Go to the line**, and look at the line above too.
3. **Say in your own words** what Node could not do.
4. **Change one thing.** If you change three things and it works, you do not know why.
5. **Run it again.** A *different* message is progress: the first mistake is gone.

If there are several mistakes, Node shows only the first one. That is normal, and does not mean that you have made things worse.

## Example: a wrong result without a message

This program should print the average of two numbers:

```js
import { ask } from "../../helpers/ask.js";

const first = ask("First number: ");
const second = ask("Second number: ");

const sum = first + second;
const average = sum / 2;
console.log("Average: " + average);
```

```text
First number: 4
Second number: 8
Average: 24
```

It should be 6. Somewhere between the input and the output a value goes wrong. Do not guess. **Make the values visible** with extra lines:

```js
import { ask } from "../../helpers/ask.js";

const first = ask("First number: ");
const second = ask("Second number: ");
console.log("first:", first, typeof first);

const sum = first + second;
console.log("sum:", sum, typeof sum);

const average = sum / 2;
console.log("Average: " + average);
```

```text
First number: 4
Second number: 8
first: 4 string
sum: 48 string
Average: 24
```

Now you can see it. `first` is still right, but it is a string. `sum` is the first wrong value: 48 instead of 12. So the problem is between these two lines, and
the reason is the type. With `Number(...)` around both `ask` it works.

Delete the extra lines when you have finished.

This works for every wrong result:

1. Find input for which you know the right result.
2. Compare the values step by step with what you expect.
3. The mistake is between the last right value and the first wrong one.

## Exercises

Use `module-1/practice` for the first four.

1. **Predict.** Which kind of mistake is each of these: the program does not start, it stops in the middle, or the result is wrong?

   ```text
   a) const age = 20
      console.log(Age);
   b) console.log("Sum: " + 2 + 2);
   c) console.log("Hello);
   d) const x = 1;
      x = x + 1;
   ```

2. **Run.** Try each of them in a file of its own.

   ::: details Answer
   a) It stops in the middle: `ReferenceError: Age is not defined`. The missing semicolon after `20` is not a problem here, but write it all the same.
   b) The result is wrong: it prints `Sum: 22`.
   c) It does not start: `SyntaxError: Invalid or unexpected token`.
   d) It stops in the middle: `TypeError: Assignment to constant variable.`
   :::

3. **Fix.** Correct this program with the help of the messages. For each one, write down what it means in your own words.

   ```js
   const hour = 9;

   if (hour < 12 {
     console.log("Good morning");
   } else {
     console.log("Good " + afternoon);
   }
   }
   ```

   ::: details Answer
   Line 3 needs `)` before `{`. The last `}` is one too many. After that the program runs without a message, but one mistake is still there: `afternoon` needs quotes.
   Node notices it only when it executes that line. Try it with `hour` set to 15. This is why you should try every block of an `if`.
   :::

4. **Write.** Take one of your own programs that works. Put three mistakes into it, one of each kind, and let somebody else find them. If you study alone, wait a day
   and find them yourself.
5. **Fix:** `module-1/four-errors`
