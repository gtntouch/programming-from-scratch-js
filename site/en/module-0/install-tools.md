# 0.3 Installing Node.js and a code editor

**Goal:** have the two programs you need for writing and running JavaScript.

## Node.js

Your computer cannot run JavaScript on its own. [Node.js](/en/glossary#node-js) is a program that reads a JavaScript file and
carries out its instructions. Its short name is Node.

Programs change over time, and each release has a number, its [version](/en/glossary#version). Node offers several versions
at once. Take the one marked [LTS](/en/glossary#lts), "long-term support": it receives corrections for years, so
it is the safe choice.

1. Open [nodejs.org/en/download](https://nodejs.org/en/download).
2. Check that an **LTS** version is selected.
3. **Windows and macOS:** download the installer, open it and accept the suggested settings.
   **Linux:** follow the instructions that the page shows for your system.
4. Close the terminal and open it again. A terminal that was already open does not know about new programs.

### Check that it works

```sh
node --version
```

You should see the letter `v` and three numbers, for example `v24.24.0`. Yours will probably be different. That is fine if
the version is LTS.

If the terminal says that `node` is not found or not recognized, close every terminal window, open a new one and try
again. If that does not help, restart the computer.

## A code editor

A [code editor](/en/glossary#code-editor) is a program for writing code. A word processor such as Word is not suitable, because
it stores fonts and page layout together with the text, and Node cannot read that. A code editor stores plain text only,
and it colours the parts of your code, so that mistakes are easier to see.

This course uses Visual Studio Code, or VS Code for short. It is free.

1. Open [code.visualstudio.com](https://code.visualstudio.com/) and download the version for your system.
2. **Windows:** run the installer and accept the suggested settings.
   **macOS:** open the downloaded file, then move Visual Studio Code to your Applications folder.
   **Linux:** follow the instructions on the site.
3. Open VS Code. You do not have to sign in. Close any welcome pages.

If you already know another code editor well, you may use it, but the lessons describe VS Code.

### Turn the AI features off

VS Code comes with an AI assistant that suggests code while you type. Turn it off before you write anything:

1. Open the settings: **Ctrl+,** on Windows and Linux, **Cmd+,** on macOS.
2. Type `disable AI features` in the search field.
3. Tick the box for the setting **Chat: Disable AI Features**.

### Open your course folder

1. Choose **File > Open Folder** and open `js-course`, which is in your home folder.
2. If VS Code asks whether you trust the authors of the files, answer yes. The author is you.

The list on the left shows what is in the folder. It is called the Explorer.

### Use the terminal inside VS Code

Choose **Terminal > New Terminal**. A terminal opens at the bottom of the window, already in `js-course`.
It is the same kind of terminal as before. From now on, use this one, so that your code and your terminal are side by side.

## Example: your first text file

1. In the Explorer, point at `js-course` and click the **New File** icon.
2. Type the name `notes.txt` and press Enter.
3. Write a sentence in the file.
4. Save it with **Ctrl+S**, or **Cmd+S** on macOS.
5. Type `ls` in the terminal. The new file is in the list.

A dot next to the file name at the top means that the file has changes you have not saved. **Unsaved changes do not exist for any
other program**, including Node. Forgetting to save is one of the most common reasons why "nothing changed".

## Exercises

1. **Predict, then run.** What will the terminal show if you type `nod --version`, without the `e`? Try it, and
   read the whole message.

   ::: details Answer
   It says that the command `nod` is not found or not recognized. Remember this message: when you see it, first
   check your spelling.
   :::

2. **Modify.** Add a second sentence to `notes.txt`, but do not save. Look for the dot. Then save and see it disappear.
3. **Write.** In the terminal, make a folder called `first-program` inside `js-course`. In VS Code, create a file
   `hello.js` in that folder. Leave it empty: you will need it in the next lesson.
4. **Check.** Type commands that show that `hello.js` is where it should be.

   ::: details Answer
   From `js-course`: `cd first-program`, then `ls`.
   :::
