# Setup

**State:** repository, VitePress site (`en`, `ru`), Pages deployment and the exercise template source (`exercises/`) exist. The separate template repository, tests workflow and private repository are not built yet.

## Parts

| Part | Where |
| --- | --- |
| Lessons | VitePress site on GitHub Pages |
| Exercises and projects | Template repository each student copies |
| Feedback | Node's test runner, locally and on GitHub Actions |
| Questions | GitHub Discussions |

## Proposed layout
- `site/en/module-N/` and `site/ru/module-N/`: lessons, with matching file names
- `site/.vitepress/`: site configuration
- `exercises/module-N/`: exercise sources and tests, published to the student template

## Tools
- A current LTS version of Node.js, npm, Git
- ES modules; `node --test` for tests; no other test framework

## Manual steps for the course author
- Create the repository.
- In **Settings > Pages**, set the source to **GitHub Actions**.
- On a free GitHub plan, Pages needs a public repository. That also makes `planning/` public.
  Keep checkpoints and solutions in a separate private repository.
