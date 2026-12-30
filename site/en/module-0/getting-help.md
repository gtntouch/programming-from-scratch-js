# 0.6 How to ask for help and read documentation

**Goal:** find answers yourself, and ask questions that people can answer.

## Documentation

[Documentation](/en/glossary#documentation) is the official description of a tool or language: what it can do, and how to use it.
Nobody remembers everything. Experienced programmers look things up every day.

Two sources matter in this course:

- [MDN](/en/glossary#mdn) at [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/JavaScript) describes the
  JavaScript language.
- The [Node.js documentation](https://nodejs.org/docs/latest/api/) describes what Node adds to it.

These pages are written for people who already program, so at first you will understand only part of them. That is normal. Read them like this:

1. Read the first paragraph. Is this the right page?
2. Go to the **examples**. They often tell you all you need.
3. Skip what you do not understand, and come back to it in a later module.

## Example: a documentation page

Open the MDN page about [`console.log`](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static). Do not
try to understand all of it. Find only the sentence at the top that says what `console.log` does.

You will also see long sections with unfamiliar words. You can use `console.log` perfectly well without them.

## Searching

- Search for the **words of the error message**, without the names of your own files:
  `SyntaxError: Invalid or unexpected token`.
- Add the name of the language or tool: `javascript`, `node`, `git`.
- Look at the date. Advice that is ten years old may be out of date.
- Scroll past AI answers.
- Never type a command from the internet into your terminal if you do not know what it does.

## Asking a person

Questions about the course go to
[GitHub Discussions](https://github.com/gtntouch/programming-from-scratch-js/discussions), the
[discussion board](/en/glossary#discussion-board) of the course. Search there first: someone may have asked already.

Compare two questions:

> My program doesn't work, please help!!!

Nobody can answer this one. Now the second:

> **Exercise broken-program: "consol is not defined"**
>
> I want the program to print four lines. It prints two and then stops with this message:
>
> `ReferenceError: consol is not defined`
>
> I have compared line 4 with the lesson but I cannot see a difference.
> I use Windows and Node v26.15.1.

This one can be answered in a minute. A good question has four parts:

1. **What do you want to happen?**
2. **What happens instead?** Give the exact message.
3. **What have you tried?**
4. **What are you working with?** Your system, the version of Node, and the few lines of code that matter.

Two more rules:

- **Send code and messages as text, not as a picture.** People can copy and search text. On GitHub, put a line with three `` ` `` marks before the
  code and another one after it, and it stays readable.
- **Ask for a hint, not for a finished solution**, and give hints when you help others. Anyone who wants to see a solution can
  open the solutions page of the module.

While you write such a question, you will often find the answer yourself. That is not wasted time. It is one of the best ways to solve a problem.

When someone has helped you, write what the solution was. The next person will find it.

## Exercises

1. **Read.** Open the example page from this lesson again. Which section contains the examples? How many are there?
2. **Search.** What does the command `git status --short` do? Find the answer in the official
   [Git documentation](https://git-scm.com/docs/git-status), then try it.

   ::: details Answer
   It shows the same information as `git status`, in a short form: one line for each file.
   :::

3. **Fix.** Rewrite this question so that it can be answered. Invent the missing details.

   > git is broken, it says something about a repository, what do I do

   ::: details One possible answer
   **git status: "not a git repository"**

   I want to see the state of my project, but `git status` prints
   `fatal: not a git repository (or any of the parent directories): .git`.
   I ran `git init` yesterday, and it worked. `pwd` shows `/Users/ada/js-course`. I use macOS.

   With these details the answer is easy to see: the repository is the folder `first-program`, and the terminal is one folder too high.
   :::

4. **Write.** Think of a problem you had in this module. Write the question you would have asked, with all four parts. If you still
   do not know the answer, post it.
