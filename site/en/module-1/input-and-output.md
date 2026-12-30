# 1.5 Input and output

**Goal:** write programs that ask the user questions and use the answers.

## Input

So far your programs do the same thing every time. To make one useful for other people, it has to receive information while
it is running. That information is its [input](/en/glossary#input). The person who runs the program is the [user](/en/glossary#user).

Most programs have the same shape:

1. **Input:** get the information.
2. **Calculation:** work out the result.
3. **Output:** show the result.

## The helper `ask`

The course gives you a small [helper](/en/glossary#helper), `ask`: ready-made code that prints a question and waits for the answer. To use it, begin
your file with this line:

```js
import { ask } from "../../helpers/ask.js";
```

It means: "get `ask` from the file `helpers/ask.js`". You know `..` from the terminal: it means one folder up. From `module-1/practice`,
two folders up is the main folder of your repository, and that is where `helpers` is. For now, copy the line as it is. Module 7 explains
how it works, and at the end of the course you will be able to read the helper itself.

The files of the exercises already contain this line.

## Example: hello, you

Create `hello.js` in `module-1/practice`:

```js
import { ask } from "../../helpers/ask.js";

const name = ask("What is your name? ");
console.log("Nice to meet you, " + name + "!");
```

Run it. The program prints the question and stops. Type a name and press Enter:

```text
What is your name? Ada
Nice to meet you, Ada!
```

Look at the third line of the program:

- `ask("What is your name? ")` prints the question. The space before the closing quote keeps the answer away from the question mark.
- Node waits here. It does not go on to the next statement until the user presses Enter.
- `ask(...)` is an expression, and its value is the text that the user typed. `const name =` stores it.

If you leave out `const name =`, the program still asks, but the answer is lost.

To stop a program that is waiting, press **Ctrl+C**.

## The answer is always a string

Whatever the user types, `ask` gives you a string. If they type `20`, you get `"20"`. If they only press Enter, you get the empty string `""`.

```js
import { ask } from "../../helpers/ask.js";

const age = ask("How old are you? ");
console.log(typeof age);
```

```text
How old are you? 20
string
```

For joining texts, this does not matter. For calculating it matters a lot, and the next lesson is about that.

## Good questions, good output

You know what your program expects. The user does not, so tell them:

| Unclear | Clear |
| --- | --- |
| `Height?` | `Height in cm: ` |
| `Student?` | `Are you a student (yes/no)? ` |
| `17` | `Total price: 17` |

## How tests use your program

In exercises with input, the tests run your program and type the answers for you. Two things follow from that:

- **Ask the questions in the order given in the task**, and do not add any. Otherwise the answers end up in the wrong places.
- **The wording is up to you.** The tests usually look only at the last line your program prints. If the answer is a number, they take the last number in
  that line.

If you ask more questions than the task says, you will see this message: `ask() got no answer`.

## If something goes wrong

- **`ReferenceError: ask is not defined`**: the line with `import` is missing.
- **`Cannot find module '.../helpers/ask.js'`**: the file is not in a folder such as `module-1/practice`, or the path in the first line is different.
- **`ParserError` or `syntax error`, with `ask(` in the message:** you typed JavaScript into the terminal. The terminal does not run it.
  Put the code in a file and run the file with `node`.
- **The program does nothing:** perhaps it is waiting for you. Is there a question without a text?

## Exercises

Use `module-1/practice` for the first four.

1. **Predict.** The user types `red` and then `blue`. What does the program print at the end?

   ```js
   import { ask } from "../../helpers/ask.js";

   let colour = ask("First colour: ");
   colour = ask("Second colour: ");
   console.log("You like " + colour + ".");
   ```

2. **Run.** Try it in a file `colours.js`.

   ::: details Answer
   `You like blue.` The second answer replaces the first one.
   :::

3. **Fix.** Change the program so that it prints both colours.

   ::: details Answer
   It needs two variables, for example `const firstColour` and `const secondColour`.
   :::

4. **Write.** Create `story.js`. Ask for an animal, a place and a food, then print a short story that uses all three. Let someone else
   try it. Did they understand your questions?
5. **Write:** `module-1/greeting`
