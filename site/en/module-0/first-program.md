# 0.4 Running your first program

**Goal:** write a program, run it, and repair it when it breaks.

## Example: hello

Open `hello.js` from the previous lesson and type this code. Type it by hand rather than copying it: your fingers
learn too.

```js
console.log("Hello!");
console.log("This is my first program.");
```

Save the file. In the terminal, go to the folder `first-program` and run the program:

```sh
node hello.js
```

You will see:

```text
Hello!
This is my first program.
```

What a program shows in the terminal is its [output](/en/glossary#output). Programmers also say that the program *prints* it.

## What the code means

```js
console.log("Hello!");
```

- [`console.log`](/en/glossary#console-log) is an instruction: "print this".
- The round brackets `( )` hold what should be printed.
- The quotes `" "` show where the text begins and ends. They are not printed.
- The semicolon `;` ends the instruction, like the full stop at the end of a sentence.

Node carries out the instructions from top to bottom, one after another. Each `console.log` prints on a new line.

`node hello.js` means: "Node, run the file `hello.js`". Node looks for the file in the current folder,
so the terminal has to be in the right place.

## Comments

```js
// This program greets the user.
console.log("Hello!"); // prints one line
```

Node ignores everything after `//` on the same line. Such a note is a [comment](/en/glossary#comment). Comments are for people
who read the code, and that includes you, next month.

## When the program breaks

A mistake in code is not a disaster. It happens to every programmer many times a day. Node stops and shows an
[error message](/en/glossary#error-message), and that message is there to help you.

Here a quote is missing:

```js
console.log("Hello!);
```

Node prints something like this:

```text
/Users/ada/js-course/first-program/hello.js:1
console.log("Hello!);
            ^^^^^^^^^

SyntaxError: Invalid or unexpected token
    at wrapSafe (node:internal/modules/cjs/loader:1866:18)
    ...
```

It looks like a lot, but you need only three parts of it:

1. **Where:** `hello.js:1` means line 1 of the file `hello.js`. The marks `^^^` point to the place in that line.
2. **What:** `SyntaxError` means that the code breaks the rules of the language, so Node cannot read it.
3. The lines that begin with `at` describe the inside of Node. Ignore them for now.

Now a different mistake, a misspelled word:

```js
console.log("Start");
consol.log("Hello!");
```

```text
Start
/Users/ada/js-course/first-program/hello.js:2
consol.log("Hello!");
^

ReferenceError: consol is not defined
```

`ReferenceError: consol is not defined` means "I do not know the word `consol`". Compare the two cases:

- With the missing quote, nothing was printed. Node reads the whole file first, and it could not read this one.
- With the misspelled word, `Start` was printed. Node could read the file. It stopped only when it reached line 2.

One more message you will certainly meet:

```text
Error: Cannot find module '/Users/ada/js-course/hello.js'
```

Node did not find the file. Either its name is misspelled or the terminal is in the wrong folder. Check with `pwd` and `ls`.

Module 1 has a whole lesson about error messages.

## Exercises

Do these in the folder `first-program`.

1. **Predict.** What will this program print, and in what order?

   ```js
   console.log("one");
   // console.log("two");
   console.log("three");
   console.log("one");
   ```

2. **Run.** Create a file `order.js` with this code and run it. Were you right?

   ::: details Answer
   `one`, `three`, `one`. The second line is a comment, so Node ignores it.
   :::

3. **Fix.** This program has two mistakes. Create a file `weather.js`, copy the code exactly as it is, and use the error messages to
   repair it. Correct one mistake at a time, and run the program after each.

   ```js
   console.log("Today it is sunny.");
   console.log("Tomorrow it will rain.);
   console.lgo("Take an umbrella!");
   ```

   ::: details Answer
   Line 2 needs a quote after `rain.` On line 3, `lgo` should be `log`. The message for line 3 is
   `TypeError: console.lgo is not a function`. In other words: "I cannot carry out `console.lgo`". Module 3
   explains the word *function*.
   :::

4. **Modify.** Change `hello.js` so that it prints your name and one thing you like.
5. **Write.** Create a file `picture.js` that prints a picture made of characters, at least four lines high. For example:

   ```text
     *****
    * o o *
    *  -  *
     *****
   ```

   Do not use the characters `\` and `"` in your picture. They have a special meaning inside quotes, which you will learn about later.
