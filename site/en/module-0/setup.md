# 0.3 Set up your computer

**Goal:** install everything you need for the course, download the exercises, and check that it all works together.

You do this once. Work through the steps in order, because later steps need the earlier ones. Where the steps differ between Windows, macOS and Linux,
follow only the part for your system.

**You need:**

- the folder `js-course` from [lesson 0.2](./files-and-terminal#create-your-course-folder)
- an internet connection and an email address
- permission to install programs on your computer

::: tip Linux: what `sudo` means
Some commands for Linux begin with `sudo`. It runs the command as the administrator of the computer, so it asks for your password.
Nothing appears while you type the password. That is normal: type it and press Enter.

The commands in this lesson are for Ubuntu, Debian and systems based on them, such as Linux Mint. On Fedora, write `dnf` instead of `apt`.
:::

## Step 1. Node.js

Your computer cannot run JavaScript on its own. [Node.js](/en/glossary#node-js) is a program that reads a JavaScript file and
carries out its instructions. Its short name is Node.

Programs change over time, and each release has a number, its [version](/en/glossary#version). Node offers several versions
at once. Take the one marked [LTS](/en/glossary#lts), "long-term support": it receives corrections for years, so
it is the safe choice.

### Windows and macOS

1. Open [nodejs.org/en/download](https://nodejs.org/en/download).
2. Check that an **LTS** version is selected at the top.
3. Further down the page, find the prebuilt Node.js for your system, and click the button for the **installer**.
4. Open the downloaded file and accept the suggested settings.

### Linux

1. Install `curl`, a small program that downloads files. The next commands need it:

   ```sh
   sudo apt update
   sudo apt install curl
   ```

2. Open [nodejs.org/en/download](https://nodejs.org/en/download).
3. At the top, select an **LTS** version, **Linux**, **nvm** and **npm**. The page now shows a few commands. `nvm` is a program that installs Node for you.
4. Copy the commands into the terminal one at a time, and wait for each to finish.

### Check

Close the terminal and open it again. A terminal that was already open does not know about new programs. Then type:

```sh
node --version
```

You should see the letter `v` and three numbers, for example `v26.15.1`. Yours will probably be different. That is fine if
the version is LTS.

## Step 2. A code editor

A [code editor](/en/glossary#code-editor) is a program for writing code. A word processor such as Word is not suitable, because
it stores fonts and page layout together with the text, and Node cannot read that. A code editor stores plain text only,
and it colours the parts of your code, so that mistakes are easier to see.

This course uses Visual Studio Code, or VS Code for short. It is free. If you already know another code editor well, you may use it, but
the lessons describe VS Code.

Download it from [code.visualstudio.com/download](https://code.visualstudio.com/download):

- **Windows:** run the installer and accept the suggested settings.
- **macOS:** open the downloaded file, and drag Visual Studio Code into your Applications folder. Always start it from there.
- **Linux:** download the file that ends in `.deb`, or `.rpm` for Fedora. In the terminal, go to the folder with the download and install it.
  Type the name of your file after `./`:

  ```sh
  cd ~/Downloads
  sudo apt install ./code_VERSION_amd64.deb
  ```

Open VS Code. You do not have to sign in. Close any welcome pages.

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
It is the same kind of terminal as before. **From now on, use this one**, so that your code and your terminal are side by side.

## Step 3. Git

[Git](/en/glossary#git) is a program that records the changes in a folder. You also use it to download the exercises. Lesson 0.5 shows how to
work with it; here you only install it.

First check whether you have it already:

```sh
git --version
```

If you see a version number, go on to step 4. If not:

- **Windows:** download the installer from [git-scm.com](https://git-scm.com/install/windows) and accept the suggested settings. There
  are many screens; you do not need to change anything.
- **macOS:** the command above opens a window that offers to install the "command line developer tools". Accept, and wait
  until it has finished. If no window opens, type `xcode-select --install`.
- **Linux:** type `sudo apt install git`.

Then close VS Code completely, open it again, and repeat the check.

## Step 4. A GitHub account

[GitHub](/en/glossary#github) is a website where people store and share their code. The exercises of this course are there, and your own work will be too.

1. Sign up at [github.com](https://github.com/). Choose a user name you would show to an employer. The free plan is enough.
2. Open [Settings > Emails](https://github.com/settings/emails) and switch on **Keep my email addresses private**.
3. On the same page, find the address that ends in `@users.noreply.github.com`, and copy it. You need it in the next step.

## Step 5. Tell Git who you are

Git writes your name and an email address into everything you record with it. Anyone who can see your work on GitHub can read them. With the address from
step 4, your real one stays private.

Type these commands with your own name and the address you copied:

```sh
git config --global user.name "Ada Lovelace"
git config --global user.email "12345+ada@users.noreply.github.com"
git config --global init.defaultBranch main
```

They print nothing. The last one is a setting that you will need in lesson 0.5, where it is explained.

## Step 6. Get the course exercises

A [repository](/en/glossary#repository) is a folder whose changes Git records. The exercises for the whole course are in one repository on GitHub. First you make a copy of it that
belongs to you, then you download your copy.

### Make your copy on GitHub

1. Open [programming-from-scratch-js-exercises](https://github.com/gtntouch/programming-from-scratch-js-exercises).
2. Click **Use this template**, then **Create a new repository**.
3. Enter the name `js-exercises` and choose **Public** or **Private**, as you prefer. A public copy is easier to show when
   you ask for help.
4. Click the button that creates the repository.

### Download it

To [clone](/en/glossary#clone) a repository means to download it together with everything Git has recorded about it. In the terminal inside VS Code, replace `YOUR-USERNAME` with
your GitHub user name:

```sh
cd ~/js-course
git clone https://github.com/YOUR-USERNAME/js-exercises.git
```

If a browser window or a message in VS Code asks you to sign in to GitHub, follow it. Later, your computer remembers you.

### Check that GitHub knows you

```sh
cd js-exercises
git push
```

`git push` sends your work to GitHub. There is nothing to send yet, but GitHub checks who you are all the same. If you have not signed in before, you are asked to do so now. In the end you
should see:

```text
Everything up-to-date
```

## Step 7. The final check

Type these commands one at a time, in the terminal inside VS Code, and compare:

| Command | What you should see |
| --- | --- |
| `node --version` | `v` and three numbers |
| `git --version` | `git version` and some numbers |
| `git config --global user.name` | your name |
| `git config --global user.email` | the address that ends in `@users.noreply.github.com` |
| `cd ~/js-course/js-exercises/module-0/three-lines` | nothing |
| `node exercise.js` | `This is the first line.` |
| `node --test` | a list with `✔` and `✖`, and near the end `pass 2` and `fail 1` |

The last two commands run a small program from the course and then its tests. **One test fails, and it should**: it belongs to an exercise you have not
solved yet.

Your folders now look like this:

```text
js-course
└── js-exercises
    ├── helpers
    ├── module-0
    └── module-1
```

There may be more modules, and a few other files. If everything in the table is right, your computer is ready for the whole course.

## If something goes wrong

| Problem | What to do |
| --- | --- |
| `node` or `git` is not found or not recognized | Close every terminal window and VS Code, open them again and try once more. If that does not help, restart the computer. |
| Linux: `curl` is not found | Do the first part of step 1 for Linux. |
| Linux: `Permission denied` when you install a program | The command needs `sudo` at the beginning. |
| `Repository not found` | Check the address for spelling mistakes. Is your user name in it? Are you signed in to the right account? |
| `destination path 'js-exercises' already exists` | You have downloaded it already. Go on with the next command. |
| `not a git repository` | The terminal is in the wrong folder. Type `cd ~/js-course/js-exercises`. |
| The terminal asks for a user name and password | Your normal GitHub password does not work here. Press Ctrl+C, and make sure you are using the terminal inside VS Code. If it asks again, follow [GitHub's instructions](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git). |
| `cd` does not find `js-course` | Create the folder first: [lesson 0.2](./files-and-terminal#create-your-course-folder). |

If none of this helps, [ask for help](./getting-help). Say which system you use, which step you are at, and what the message says.

## Example: your first text file

1. In the Explorer, point at `js-course` and click the **New File** icon. The file should be in `js-course` itself, not in `js-exercises`.
2. Type the name `notes.txt` and press Enter.
3. Write a sentence in the file.
4. Save it with **Ctrl+S**, or **Cmd+S** on macOS.
5. Type `cd ~/js-course` in the terminal, then `ls`. The new file is in the list.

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
   `cd ~/js-course/first-program`, then `ls`.
   :::
