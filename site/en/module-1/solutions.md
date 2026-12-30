# Module 1: solutions

**Try each exercise yourself first**, and give it real time. If you are stuck, read the task and the error message again, print the values of your variables, and
then [ask for a hint](/en/module-0/getting-help).

When you do open a solution, do not copy it. Understand it, close it, and write your own from memory. Yours may look different: if it does
what the task asks and you can explain it, it is right.

## countdown

::: details Show the solution
<<< ../../../solutions/module-1/countdown/exercise.js
:::

## three-types

::: details Show the solution
<<< ../../../solutions/module-1/three-types/exercise.js

All three values had quotes, and the quotes decide: `"42"` and `"true"` are texts. Your values may be different ones.
:::

## swap

::: details Show the solution
<<< ../../../solutions/module-1/swap/exercise.js

With only the two lines from the task, the program prints `coffee` twice. After `left = right`, the value `"tea"` is gone. So you have to keep it in a third variable first, like
a third cup.
:::

## average

::: details Show the solution
<<< ../../../solutions/module-1/average/exercise.js

Without the brackets, only `third` is divided by 3, because `/` comes before `+`. The program printed 15.
:::

## time-parts

::: details Show the solution
<<< ../../../solutions/module-1/time-parts/exercise.js

If you take the remainder away first, the division by 60 comes out even.
:::

## greeting

::: details Show the solution
<<< ../../../solutions/module-1/greeting/exercise.js
:::

## sum-of-two

::: details Show the solution
<<< ../../../solutions/module-1/sum-of-two/exercise.js

`ask` gives strings, and `+` joins strings. That is why `2` and `3` gave `23`.
:::

## temperature

::: details Show the solution
<<< ../../../solutions/module-1/temperature/exercise.js

The brackets are not necessary here, but they make the order easy to see. And -40 is the temperature at which both scales show the same number.
:::

## can-ride

::: details Show the solution
<<< ../../../solutions/module-1/can-ride/exercise.js

The brackets matter. Without them, `&&` comes first, and every visitor with an adult may ride, however small they are.
:::

## leap-year

::: details Show the solution
<<< ../../../solutions/module-1/leap-year/exercise.js

You can also write everything in one expression, but then it is harder to compare it with the rule.
:::

## grade

::: details Show the solution
<<< ../../../solutions/module-1/grade/exercise.js

- **The order was wrong.** 95 is also greater than 50, so the first condition caught it, and Node skipped the rest.
- **`>` instead of `>=`.** With exactly 50 points, the result was F instead of C.
:::

## largest-of-three

::: details Show the solution
<<< ../../../solutions/module-1/largest-of-three/exercise.js

The program takes the first number as the largest so far, and corrects this when it meets a larger one. Note that these are two separate `if` statements, not `else if`: both
questions have to be asked. The idea also works for a hundred numbers, and you will use it again in Module 2.

A solution with `&&` is right too, for example `first >= second && first >= third`. It needs `>=`, not `>`, or it goes wrong with equal numbers.
:::

## calculator

::: details Show the solution
<<< ../../../solutions/module-1/calculator/exercise.js

`first + second` and `first - second` need brackets here, because of the string in front of them. `*` and `/` come before `+` anyway.
:::

## four-errors

::: details Show the solution
<<< ../../../solutions/module-1/four-errors/exercise.js

1. **Line 9: `missing ) after argument list`.** Node reports this one first, although it is not at the top. It is a `SyntaxError`, and Node finds those before it executes anything.
2. **Line 7: `Assignment to constant variable`.** `total` was a `const` with the value 0. It is best to declare it only when you know its value.
3. **Line 8: `flim is not defined`.** A spelling mistake.
4. **Line 10: no message.** `"Total: " + tickets + price` joins 3 and 9 to `39`. The right total had been calculated already, but it was not used.

The line numbers are those of the exercise file.
:::

## Project

::: details Show the solution
<<< ../../../solutions/module-1/project/ticket-price.js

- The checks come first, and the price is calculated only if all three answers make sense.
- The answer about the age is kept as a string too, because `Number("")` is 0. Otherwise an empty answer would be a free ticket.
- For the ages, each condition relies on the ones before it: `age < 16` is reached only if `age < 4` was false.
- The seniors are checked before the student card, because the card makes no difference for them.
- `if (price > 0)` keeps the tickets for small children free. Without it they would cost -2 on Tuesdays.
:::

## Checkpoint

::: details Task 1: parcels
<<< ../../../solutions/module-1/checkpoint/task-1.js

There were four mistakes: `cost` was a `const` that changed, `Cost` had a capital letter, the answers were not converted to numbers, and the brackets around the sum of
the weights were missing. The last two give no error message.
:::

::: details Task 2: seconds
<<< ../../../solutions/module-1/checkpoint/task-2.js
:::

::: details Task 3: triangle
<<< ../../../solutions/module-1/checkpoint/task-3.js

One comparison is not enough, because you do not know which length is the longest.
:::

::: details Task 4: days in a month
<<< ../../../solutions/module-1/checkpoint/task-4.js

`switch` compares like `===`, so the answer has to be converted with `Number` first.
:::

::: details Task 5: parking
<<< ../../../solutions/module-1/checkpoint/task-5.js

The reduction for people who live in the street is calculated once, after the price is known. That is simpler than repeating it in every block.
:::
