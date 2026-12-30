# 0.1 How the course works

**Goal:** know how to study in this course, what is checked, and why you work without AI.

## What you are learning

A [program](/en/glossary#program) is a list of instructions that a computer follows. People write
those instructions as text, and that text is called [code](/en/glossary#code).

Code is written in a [programming language](/en/glossary#programming-language): a language with
strict rules, so that a computer can follow it without guessing. This course uses
[JavaScript](/en/glossary#javascript), one of the most widely used programming languages.

The language is the smaller part of what you will learn. The larger part is splitting a problem into
steps that are small and exact enough for a computer. That skill carries over to any language.

## The exercise cycle

Most exercises follow the same five steps:

1. **Predict.** Read the code and say what it will do, before you run it.
2. **Run.** Let the computer follow the instructions, and compare the result with your prediction.
3. **Fix.** Correct code that does not work.
4. **Modify.** Change working code so that it does something new.
5. **Write.** Create your own code from nothing.

Do not skip the first step. When your prediction is wrong, you have found something you misunderstood,
and that is the most useful moment in the whole exercise. Write predictions down, so that you cannot
quietly change your mind afterwards.

## Example: the cycle without a computer

Here is a "program" for making tea, for a robot that does exactly what it is told and nothing more:

```text
1. Take a cup.
2. Put a tea bag in the cup.
3. Pour water from the kettle into the cup.
4. Switch the kettle on and wait until the water boils.
5. Give the cup to the guest.
```

**Predict:** what will the guest get?

::: details Answer
Cold water with a tea bag in it. The robot pours the water in step 3, but only boils it in step 4.
A person would notice the problem. A computer does not: it follows the instructions in the order you wrote them.
:::

**Fix:** which instruction has to move, and where to?

::: details Answer
Instruction 4 has to come before instruction 3.
:::

## What is checked

- **Tests.** Most exercises come with [tests](/en/glossary#test): small programs that run your code and
  check that it does what the task asks. You can run them as often as you like.
- **Projects.** Every module ends with a small project. For each one you write or record a short
  [walkthrough](/en/glossary#walkthrough), in which you explain in your own words how it works.
- **Checkpoints.** Each of Modules 1 to 8 ends with a [checkpoint](/en/glossary#checkpoint): a task
  with a time limit, on material you have not seen before, which is checked automatically.
  You need to pass it to continue. Module 0 has no checkpoint.
- **Capstone.** In Module 9 you build an application of your own, the
  [capstone](/en/glossary#capstone). An experienced developer reviews it.
- **Interview.** At the end you solve tasks in a live conversation, in English or Russian.

## No AI assistants

An [AI assistant](/en/glossary#ai-assistant) is a tool that writes text or code when you describe what
you want. ChatGPT, Claude, Gemini and GitHub Copilot are examples. **In this course you may not use them**,
whether for exercises, projects or checkpoints, or to explain a task to you.

The reason is practical. You learn to program by being stuck and finding your own way out. An assistant removes
exactly that part. The code appears, it often works, and it feels like progress, but you have not
practised anything. You usually notice this only later, when you have to work without help.

There is a second reason. AI assistants make mistakes that look convincing. To notice them, you need to be able to
read and judge code yourself, and that is what you are learning here.

Nobody can watch your screen, so this rule depends on you. The checkpoints and the interview will show
you whether you kept it.

**You may use** this course, search engines, books, articles, videos and other people's explanations.
If a search engine shows an AI answer at the top of the page, scroll past it. Asking other people is
welcome too, and lesson 0.6 shows how to do it well.

**Do not copy finished solutions**, whoever wrote them.

## When it gets difficult

It will, and that does not mean you are bad at this. Try the following:

- Read the task again, slowly. A detail is often missed the first time.
- Explain the problem out loud, step by step, as if to a friend.
- Take a break. After 30 minutes without progress, a walk helps more than another 30 minutes.
- Then ask for help.

## Exercises

You need only paper for these.

1. **Predict.** The robot follows these instructions. What is written on the paper at the end?

   ```text
   1. Write the number 5 on the paper.
   2. Write the number 2 to the right of it.
   3. Erase the first number.
   4. Write the number 7 to the right of what is left.
   ```

   ::: details Answer
   `27`. After step 2 the paper shows `52`, after step 3 it shows `2`, and after step 4 it shows `27`.
   :::

2. **Modify.** Change the tea instructions so that the robot makes tea for two guests.
3. **Write.** Write instructions for the robot to do something you did today, such as locking a door or sending a
   message. Give them to another person, and ask them to do exactly what is written and nothing else.
   What did you forget to say?
4. **Plan.** Choose the days and times when you will study. About ten hours a week is a good
   target. Put them in your calendar.
