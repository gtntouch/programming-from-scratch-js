# 1.1 What a program is

**Goal:** read a program the way a computer does, one instruction at a time.

## Statements

You already know that a program is a list of instructions. In JavaScript an instruction is called a
[statement](/en/glossary#statement). This program has three:

```js
console.log("Boil the water.");
console.log("Pour it into the cup.");
console.log("Wait three minutes.");
```

Each statement ends with a semicolon, and each has a line of its own. Node would also accept them all on one line, but people
could hardly read that.

To [execute](/en/glossary#execute) a statement means to carry it out. *Run* means the same, but we usually say it about a whole program:
you run a program, and Node executes its statements.

## The order of execution

Node executes the statements **from top to bottom, one at a time**. It starts the next one only when the one before is finished.

It sounds obvious, but many mistakes come from forgetting it. Three things follow from it:

- **A statement cannot use anything that comes later.** The robot from lesson 0.1 poured the water before it had boiled it.
- **Every statement is executed once**, unless you say otherwise. In lesson 1.8 you will learn how to skip statements, and in Module 2 how to
  repeat them.
- **The computer does not know what you want.** It does what is written, even if the result makes no sense.

## Example: read before you run

Create a file `order.js` in `module-1/practice`:

```js
console.log("A");
console.log("B"); console.log("C");

// console.log("D");
console.log();
console.log("E");
```

Put your finger on the first line and move it down. Say what each statement prints. Only then run the program:

```text
A
B
C

E
```

- `B` and `C` are on two lines: what matters is the number of statements, not how they are arranged in the file.
- The empty line in the *code* prints nothing. Use empty lines to separate the parts of a program.
- `console.log()` with nothing in the brackets prints an empty line.

## Details that matter

JavaScript is strict about some things:

- **Capital letters.** `console.log` works, `Console.log` does not.
- **Spelling and punctuation.** Every bracket and quote that you open has to be closed.

It is relaxed about spaces. `console.log( "A" );` does the same as `console.log("A");`. But inside the quotes every space counts, because it is
part of the text.

## Exercises

Do the first four in `module-1/practice`.

1. **Predict.** How many lines does this program print, counting the empty ones?

   ```js
   console.log("one");
   console.log("two"); // console.log("three");

   console.log("four");
   console.log();
   console.log("five");
   ```

2. **Run.** Try it in a file `lines.js`. Were you right?

   ::: details Answer
   Five: `one`, `two`, `four`, an empty line and `five`. The text after `//` is a comment, and the empty line in the code
   does not print anything.
   :::

3. **Modify.** Change `lines.js` so that it prints the words in the opposite order. Move whole statements; do not change the texts.
4. **Write.** Create `recipe.js`, a program that prints a recipe with at least five steps. Use empty lines in the output to separate the ingredients from the
   steps. Then exchange two steps so that the recipe goes wrong. Does Node notice?

   ::: details Answer
   No. For Node both versions are correct programs. Only you know what the right order is.
   :::

5. **Fix:** `module-1/countdown`
