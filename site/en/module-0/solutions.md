# Module 0: solutions

**Try each exercise yourself first.** Being stuck for a while is part of learning, and a solution you read too early takes that
away from you. If you are stuck, read the task and the error message again, then [ask for a hint](./getting-help).

When you do open a solution, do not copy it. Understand it, close it, and write your own from memory. Yours may look different: if it does
what the task asks and you can explain it, it is right.

## three-lines

::: details Show the solution
<<< ../../../solutions/module-0/three-lines/exercise.js

Each `console.log` prints one line, so three lines need three instructions. Your text will be different.
:::

## broken-program

::: details Show the solution
<<< ../../../solutions/module-0/broken-program/exercise.js

- **Line 3** of the exercise had no quote after `starts.` Node could not read the file, so it printed nothing except the
  error message.
- **Line 4** said `consol` instead of `console`. Node could read the file now, and it printed two lines before it stopped.

The line numbers here are one lower than in your file, because your file starts with a comment.
:::

## stairs

::: details Show the solution
<<< ../../../solutions/module-0/stairs/exercise.js

**The optional step:** with two more characters on each line, the steps are 1, 3, 5, 7 and 9 characters long. The tests still
pass, because they check only two things about the stairs: that there are five lines, and that each line is longer than the one above it. They do not check by how much.
:::
