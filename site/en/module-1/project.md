# Project: ticket price calculator

**Goal:** write a complete program that asks questions, checks the answers and applies a set of rules.

**Time:** about 4 hours.

## The task

A cinema wants a program that tells visitors the price of their ticket. Write it in `module-1/project/ticket-price.js`, in your `js-exercises` repository.

The program asks three questions, in this order:

1. **Age**, a number
2. **Day** of the visit: `mon`, `tue`, `wed`, `thu`, `fri`, `sat` or `sun`
3. **Student card**: `yes` or `no`

Then it prints the price. For example:

```text
How old are you? 20
Which day (mon, tue, wed, thu, fri, sat, sun)? sat
Do you have a student card (yes/no)? yes
Your ticket costs 13
```

### The basic price

| Visitor | Price |
| --- | --- |
| under 4 years | 0 |
| 4 to 15 years | 8 |
| 16 to 64 years | 12 |
| 16 to 64 years, with a student card | 10 |
| 65 years or more | 9 |

A student card makes no difference for the other ages.

### The day

- On **Tuesday** every ticket costs 2 less.
- On **Saturday** and **Sunday** every ticket costs 3 more.
- Tickets for children under 4 are free on every day.

### Wrong answers

Print a message instead of a price if

- the age is empty, is not a number, is below 0 or is above 120
- the day is not one of the seven
- the answer about the student card is neither `yes` nor `no`

### For the tests

- The last number that your program prints must be the price.
- The messages about wrong answers must not contain any digits.
- Everything else, including the wording, is up to you.

## Suggested steps

Commit after each step.

1. **On paper first.** Calculate the price for five different visitors. You will need these examples to check your program.
2. Ask the three questions, and print the answers. Is the age a number?
3. Work out the basic price from the age alone. Try the boundary values: 3 and 4, 15 and 16, 64 and 65.
4. Add the student card.
5. Add the day. What about small children?
6. Add the checks for wrong answers.
7. Run `node --test`. If a test fails, its name tells you the visitor. Run the program yourself with the same answers.
8. Read your code again. Do the names say what the values mean? Is there anything you could write more simply?

## If you want more

These are optional. The tests should still pass, so put them into a copy of the file, for example `ticket-price-plus.js`.

- Ask how many tickets the visitor wants, and print the total. From 10 tickets on, one of them is free.
- Explain the price: print the basic price, the change for the day and the total on separate lines.

## Walkthrough

Create a file `WALKTHROUGH.md` in the folder `project`, or record yourself. Answer in your own words:

- What happens, step by step, for a student aged 20 on a Saturday? Which conditions are checked, and which blocks are skipped?
- In which order do you check things, and what would go wrong in a different order?
- Which bug took you the longest, and how did you find it?

## Check your work

- All tests pass.
- Your five examples from step 1 give the prices you calculated.
- You have tried every message yourself.
- `git log --oneline` shows the steps of your work.

When you have finished, compare your program with the [reference solution](./solutions#project). Yours will look different, and that is fine.
