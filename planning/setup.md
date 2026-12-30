# Setup

**State:** repository, VitePress site (`en`, `ru`), Pages deployment, exercise template (`exercises/`, published to the template repository) and its tests workflow exist.

## Parts

| Part | Where |
| --- | --- |
| Lessons | VitePress site on GitHub Pages |
| Exercises, checkpoints and projects | Template repository each student copies |
| Reference solutions | A solutions page per module on the site |
| Feedback | Node's test runner, locally and on GitHub Actions |
| Questions | GitHub Discussions |

## Proposed layout
- `site/en/module-N/` and `site/ru/module-N/`: lessons, with matching file names
- `site/.vitepress/`: site configuration
- `exercises/module-N/`: exercises and checkpoint with their tests, published to the student template
- `solutions/module-N/`: reference solutions, with the same folder names as in `exercises/`. The page
  `site/en/module-N/solutions.md` includes these files. They are not copied to the student template

## Tools
- A current LTS version of Node.js, npm, Git
- ES modules; `node --test` for tests; no other test framework
- `exercises/helpers/ask.js`: input for student programs. It waits for the answer without asynchronous code, which Stage 1 does not teach.
  In tests, `runProgram(url, answers)` types the answers

## Manual steps for the course author
- Create the repository.
- In **Settings > Pages**, set the source to **GitHub Actions**.
- On a free GitHub plan, Pages needs a public repository. That also makes `planning/` public.

## Publishing the student template
`exercises/` is copied by hand to the root of `gtntouch/programming-from-scratch-js-exercises`
(a GitHub template repository). There is no automation yet. Its Tests workflow fails on a fresh copy
because unsolved exercises fail; that is expected.
