# 0.5 Git basics, part 1: saving your work

**Goal:** save the states of your project so that you can always see what you changed and when.

## Why Git

You have probably seen a folder like this one:

```text
essay.docx
essay-new.docx
essay-new-final.docx
essay-new-final-2.docx
```

[Git](/en/glossary#git), which you installed in [lesson 0.3](./setup), solves this problem. You keep one copy of each file, and Git remembers the
earlier states. Almost every programming team uses it.

- A [repository](/en/glossary#repository), as you know, is a folder whose changes Git records. People often say *repo* for short.
- A [commit](/en/glossary#commit) is one saved state of the repository, with a date, an author and a short note.
- The [history](/en/glossary#history) is the list of all commits, from the first to the latest.

Saving a file and making a commit are different things. You save a file every few minutes, and the old contents are gone. You
make a commit when a small piece of work is finished, and it stays in the history.

## Example: your first commit

In the terminal, go to `first-program`, the folder from the previous lesson. Check with `pwd` that you are there: the next
command turns the *current* folder into a repository.

```sh
git init
```

Now ask Git what it sees. You will use this command more than any other:

```sh
git status
```

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	hello.js
```

The first line names the [branch](/en/glossary#branch). A branch is a line of commits. A repository can have several, but in this module you use only one. Its
name is `main`, because you chose that name in the settings in lesson 0.3.

You will see your other files in the list too. *Untracked* means that Git has noticed the file but does not record it yet.

A commit takes two steps. First choose what goes into it, then save it:

```sh
git add hello.js
git commit -m "Add hello program"
```

```text
[main (root-commit) bfbfd3a] Add hello program
 1 file changed, 1 insertion(+)
```

- `git add` puts the file into the [staging area](/en/glossary#staging-area), the place where you collect changes for the next commit.
- `git commit` saves everything in the staging area as a commit.
- `-m` is followed by the [commit message](/en/glossary#commit-message), a short note that says what changed.

Think of posting a parcel: `git add` puts things into the box, and `git commit` closes the box and writes a label on it.

## The everyday routine

1. Change something and save the file.
2. Run the program and check that it works.
3. `git status`: what has changed?
4. `git add` with the names of the files.
5. `git commit -m "..."`

`git add .`, with a dot, adds every change in the current folder. It is convenient, but look at `git status` first.

**Good commit messages** say what the commit does, starting with a verb: `Add weather program`, `Fix missing quote`.
Messages like `changes` or `asdf` will not help you in a month. In this course, commit messages are in English.

## Look at the history

```sh
git log --oneline
```

After a second commit, it looks like this:

```text
7a7c975 Print a second line
bfbfd3a Add hello program
```

The newest commit is at the top. The letters and digits at the start are its unique code. `git log` without `--oneline` also
shows the author and the date.

If the list is long, Git shows it page by page. Press **Space** for the next page and **q** to leave.

## If something goes wrong

- **`not a git repository`**: the terminal is in the wrong folder. Use `cd`.
- **`nothing added to commit`** or **`no changes added to commit`**: you forgot `git add`, or you did not save the file.
- **`Please tell me who you are`**: do [step 5 of lesson 0.3](./setup#step-5-tell-git-who-you-are) again.
- **A strange screen opens after `git commit`**: you forgot `-m`, and Git has opened a text editor for the message. Press Esc,
  type `:q!` and press Enter. Then commit again with `-m`.
- **On Windows, a warning about `LF` and `CRLF`**: it is harmless. It is about how systems mark the end of a line.
- **You ran `git init` in the wrong folder**: stop, and ask for help before you delete anything.

## Exercises

Do these in `first-program`.

1. **Predict.** You change `hello.js` and save it, then type `git commit -m "Change greeting"`, without `git add`. What
   will happen?
2. **Run.** Try it. Read the whole message.

   ::: details Answer
   Git makes no commit. It says `no changes added to commit`: you changed the file, but the staging area is empty.
   :::

3. **Fix.** Make the commit work. Then check with `git status` that nothing is left over from `hello.js`.

   ::: details Answer
   `git add hello.js`, then `git commit -m "Change greeting"`.
   :::

4. **Modify.** Commit your other files, `order.js`, `weather.js` and `picture.js`, in three separate commits, each with a
   message of its own. Look at the result with `git log --oneline`.
5. **Write.** Create a new folder `git-practice` inside `js-course`, next to `first-program`. Without looking at the lesson, turn it
   into a repository, write a small program there, and make two commits.
