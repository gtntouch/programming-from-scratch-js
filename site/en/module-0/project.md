# Project: first repository

**Goal:** go through the whole routine on your own: write a program, record your work with Git, and publish it.

**Time:** about 1.5 hours.

## The task

Create a repository called `first-repository`, with a program that introduces you, and publish it on GitHub.

It must contain:

1. **`about-me.js`**, a program that prints a small "business card" in the terminal. It should have at least six lines, a frame or
   other decoration made of characters, and at least one comment in the code.
2. **`README.md`**, with a heading, a sentence about what the program does, and the command that runs it.
3. **At least four commits**, each a small finished step, with clear messages in English.

For example, the output could look like this:

```text
+--------------------------+
|  Ada Lovelace            |
|  student, mathematics    |
|                          |
|  likes: tea, long walks  |
+--------------------------+
```

The repository can be public or private. If it is public, include only what you want strangers to read.

## Suggested steps

Try it from memory first, and open the lessons only when you are stuck.

1. Create the folder inside `js-course`, next to your other repositories. Turn it into a repository.
2. Write the first two lines of the card. Run the program, then commit.
3. Finish the card in small steps, with a commit after each one.
4. Write the README and commit it.
5. Create an empty repository on GitHub, connect it and push.

## Walkthrough

The walkthrough is for you: explaining your work shows you what you really understand.

Add a section called `Walkthrough` to your README, and answer these questions in your own words, in one or two
sentences each:

- What happens, step by step, when someone runs your program?
- What went wrong while you worked, and how did you find the reason?
- What is the difference between saving a file, making a commit and pushing?

Commit and push again.

## Check your work

- [`git status`](./git-basics) says `nothing to commit, working tree clean`.
- `git log --oneline` shows at least four commits, and each message says what changed.
- The page on GitHub shows both files, and the README is formatted.
- **The real test:** clone your repository into a different folder, for example a new folder `check` in your home folder, and
  run the program there by following your own README. Does it work? Then someone else can run it too.

## Before Module 1

You are ready to continue if you can do the following without looking anything up:

- go to a folder in the terminal and list its files
- run a JavaScript file with Node
- find the line number in an error message
- make a commit and push it

If one of these still feels uncertain, repeat that lesson's exercises. You will need all four every day from now on.
