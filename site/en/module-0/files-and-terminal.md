# 0.2 Files, folders and the terminal

**Goal:** find your way around your computer by typing commands.

## Files and folders

A [file](/en/glossary#file) is a named piece of stored information: a photo, a song, a text. Programs are
stored in files too.

A [folder](/en/glossary#folder) holds files and other folders. Another word for it is *directory*, and you will
meet both.

The end of a file name, after the last dot, is the [file extension](/en/glossary#file-extension). It tells you what
kind of file it is: `photo.jpg` is a picture, `notes.txt` is plain text. JavaScript files end in `.js`.

Windows and macOS often hide extensions. Turn them on now, because you will need to see them:

- **Windows:** open File Explorer, then choose **View > Show > File name extensions**.
- **macOS:** open Finder, then choose **Finder > Settings > Advanced > Show all filename extensions**.

## Paths

A [path](/en/glossary#path) is the address of a file or folder. It lists the folders you go through to reach it:

```text
/Users/ada/js-course/notes.txt        macOS
/home/ada/js-course/notes.txt         Linux
C:\Users\ada\js-course\notes.txt      Windows
```

All three say the same thing: inside the folder `ada` there is a folder `js-course`, and inside that there is a file
`notes.txt`. Windows separates the names with `\`, the others with `/`.

The folder that belongs to you, here `ada`, is your [home folder](/en/glossary#home-folder). Its name is
usually your user name. The short way to write its path is `~`.

## The terminal

The [terminal](/en/glossary#terminal) is a window in which you control the computer by typing instead of
clicking. Each instruction you type is a [command](/en/glossary#command). Programmers use the terminal every day,
because many of their tools have no buttons.

Open it:

- **Windows:** press the Windows key, type `PowerShell` and press Enter. Do not use the older program called
  Command Prompt: some commands are different there.
- **macOS:** press Cmd+Space, type `Terminal` and press Enter.
- **Linux:** look for "Terminal" among your applications.

You will see a short piece of text, and the terminal waits for you after it. This text is the
[prompt](/en/glossary#prompt). It looks different on every computer, for example:

```text
ada@laptop ~ %
PS C:\Users\ada>
```

In this course the prompt is not shown. Type only what you see in the example, then press Enter.

## Moving around

The terminal is always "in" one folder, called the [current folder](/en/glossary#current-folder). Commands
work there unless you say otherwise. These four commands are enough for now:

| Command | What it does |
| --- | --- |
| `pwd` | shows the path of the current folder |
| `ls` | lists what is in the current folder |
| `cd name` | goes into the folder `name` |
| `mkdir name` | makes a new folder called `name` |

`cd` has two useful special forms:

| Command | What it does |
| --- | --- |
| `cd ..` | goes up, to the folder that contains the current one |
| `cd ~` | goes to your home folder, from anywhere |

## Create your course folder

Do not skip this step: all later lessons use the folder you create here. Its name is `js-course`, and it will hold all your work
for the course.

Type these commands one at a time, and look at the result of each before you type the next:

```sh
cd ~
mkdir js-course
cd js-course
pwd
```

The last command shows a path that ends in `js-course`. If it does, your folder is ready.

On Windows, `mkdir` also prints a small table about the new folder. On macOS and Linux it prints nothing.
Printing nothing is normal: in the terminal, silence usually means that everything went well.

## Tips that save time

- **Tab** completes names. Type `cd js` and press Tab.
- **Up arrow** brings back earlier commands, so you do not have to type them again.
- **Ctrl+C** stops a command that does not finish. Use it on macOS too, not Cmd+C.
- **Names without spaces** are easier. The terminal reads `cd my folder` as two separate names. Use `my-folder`.
- Capital letters can matter. Use small letters everywhere, and you never have to think about it.

## When a command fails

You will see a message such as this one:

```text
cd: no such file or directory: js-corse
```

The wording differs between computers, but the meaning is the same: there is no folder with that name here.
Check two things: the spelling, and the folder you are in (`pwd`, then `ls`).

## Exercises

1. **Predict.** You are in your home folder. Which folder will you be in after these commands? Write down your answer.

   ```sh
   cd js-course
   mkdir practice
   cd practice
   cd ..
   ```

2. **Run.** Now type the commands, then `pwd`. Were you right?

   ::: details Answer
   You are in `js-course`. You went into `practice`, and `cd ..` took you back up.
   :::

3. **Fix.** Go to your home folder with `cd ~`. The command `cd practice` fails there. Why? Which commands take you to
   `practice` from here?

   ::: details Answer
   `practice` is inside `js-course`, not inside your home folder. Use `cd js-course` and then `cd practice`.
   You can also give the whole path at once: `cd js-course/practice`. This works on Windows too.
   :::

4. **Modify.** Inside `practice`, make two folders, `one` and `two`. Then make a folder `three` inside `two`. Check your work
   with `ls`.
5. **Write.** Starting in `three`, go to `one` using only `cd` commands. Then find another way that needs
   fewer commands.
6. Find the folder `practice` in File Explorer, Finder or your file manager. The terminal and the window show the
   same folders. You can delete `practice` there when you have finished.
