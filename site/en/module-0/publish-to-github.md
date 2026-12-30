# 0.5 Git basics, part 2: publishing to GitHub

**Goal:** put a repository online, and get your own copy of the course exercises.

So far your commits exist only on your computer. If it breaks, they are lost. On GitHub you have a second copy, and you can show
your work to others.

Use the terminal inside VS Code for this whole lesson. The first time you contact GitHub, a browser window or a
message in VS Code asks you to sign in. Follow it. Later, your computer remembers you.

## Example: publish first-program

### 1. Create an empty repository on GitHub

1. On [github.com](https://github.com/), click **+** at the top right, then **New repository**.
2. Enter the name `first-program`.
3. Choose who can see it: **Public** means everyone, **Private** means only you and the people you invite. Either is fine here.
4. Leave all other settings as they are. The repository has to be empty for now.
5. Click **Create repository**.

### 2. Connect and send

In the terminal, go to `first-program`. In the first command, replace `YOUR-USERNAME` with your GitHub user name:

```sh
git remote add origin https://github.com/YOUR-USERNAME/first-program.git
git push -u origin main
```

- A [remote](/en/glossary#remote) is a copy of the repository in another place, here on GitHub. `origin` is the usual name for it.
- To [push](/en/glossary#push) means to send your new commits to the remote.
- `-u origin main` makes Git remember where to send them. You need it only the first time.

Reload the page on GitHub. Your files are there. Click the list of commits to see your history.

### 3. From now on

After each new commit, or a few of them, one short command is enough:

```sh
git push
```

::: warning
Everything in a public repository can be read by anyone, including the old commits. Never commit passwords or other people's
personal data.
:::

## Get the course exercises

The exercises for the whole course are in one repository. You make a copy of it that belongs to you.

1. Open [programming-from-scratch-js-exercises](https://github.com/gtntouch/programming-from-scratch-js-exercises).
2. Click **Use this template**, then **Create a new repository**.
3. Enter the name `js-exercises` and choose **Public** or **Private**, as you prefer. A public copy is easier to show when
   you ask for help.
4. Click the button that creates the repository.

The new repository is on GitHub, but not yet on your computer. To [clone](/en/glossary#clone) a repository means to download it with its
whole history. In the terminal:

```sh
cd ~/js-course
git clone https://github.com/YOUR-USERNAME/js-exercises.git
```

You now have a folder `js-exercises`. It is a repository already, and it already knows its remote, so it needs no `git init`
and no `git remote add`.

Your folders should look like this:

```text
js-course
├── first-program     a repository
├── git-practice      a repository
├── js-exercises      a repository
└── notes.txt
```

The folder `js-course` itself is not a repository. Never put one repository inside another.

## What is in an exercise folder

Each exercise is in a folder of its own, for example `module-0/three-lines`:

| File | Purpose |
| --- | --- |
| `README.md` | the task |
| `exercise.js` | your code goes here |
| `exercise.test.js` | the tests; read them if you like, but do not change them |

A [README](/en/glossary#readme) is a file that explains what is in a folder. Its extension `.md` stands for
[Markdown](/en/glossary#markdown), a simple way to format plain text: `#` starts a heading, `-` starts an item in a list, and text
between `` ` `` marks is shown as code. GitHub shows such files with their formatting. In VS Code, right-click the file and choose
**Open Preview**.

## Run the tests

Go to the folder of the exercise, then run the tests:

```sh
cd ~/js-course/js-exercises/module-0/three-lines
node --test
```

```text
✔ the program runs without an error
✖ the program prints exactly three lines
✔ no line is empty
ℹ tests 3
ℹ pass 2
ℹ fail 1
```

This is part of what you will see. `✔` marks a test that passed, `✖` one that failed. Below that there are details about each failure, with many lines you do
not need. Look for the name of the failed test, and for lines like this one:

```text
1 !== 3
```

It means that the program printed 1 line, but the test expected 3. The value on the left is yours; the one on the right is the expected one.

A failing test at the start is normal: you have not solved the exercise yet.

## GitHub runs the tests too

Each time you push, GitHub runs all the tests on its own computers. This service is called
[GitHub Actions](/en/glossary#github-actions). You can see the results in the **Actions** tab of your repository. A red mark means that at least one
exercise is not solved yet, so it stays red until you have solved them all. You do not have to do anything about it.

GitHub may send you an email about each red mark. You can switch these emails off in
[Settings > Notifications](https://github.com/settings/notifications), under **Actions**.

## If something goes wrong

- **`Repository not found`**: check the address for spelling mistakes, and check that you are signed in to the right account.
- **`remote origin already exists`**: you have added the address before. To correct it, use
  `git remote set-url origin` followed by the right address.
- **The terminal asks for a user name and password:** your normal GitHub password does not work here. Press Ctrl+C, and make sure you
  are using the terminal inside VS Code. If it asks again, follow
  [GitHub's instructions](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git).
- **`failed to push some refs`**: the repository on GitHub has commits that you do not have, usually because it was not
  empty when you created it. Delete it on GitHub and create it again, without any files.

## Exercises

These are in your `js-exercises` repository. The task is in the `README.md` of each folder. After each exercise, make a commit
and push it.

1. **Predict, run, modify:** `module-0/three-lines`
2. **Fix:** `module-0/broken-program`
3. **Write:** `module-0/stairs`

When you have solved an exercise, or tried hard and are still stuck, look at the [solutions](./solutions).

When all three are solved, open the **Actions** tab. Is the latest run green? If some exercises of later modules are already in your
repository, it is still red. In that case, open the run and find the names of your three exercises.
