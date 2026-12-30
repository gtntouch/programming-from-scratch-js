# Overview

We are creating a self-paced course that teaches university students to program from scratch in JavaScript.
The goal is readiness for a junior developer job. The focus is programming itself, not frameworks or specialised topics.

- **Stage 1, programming (about 280 hours):** core language, decomposition, debugging, testing, Git.
- **Stage 2, job readiness (hours not estimated):** see `stage-2.md`.

## Decisions

| Topic | Decision |
| --- | --- |
| Programming language | JavaScript |
| Audience | University students |
| Format | Self-paced |
| AI assistants | Banned for students |
| Stage 1 scope | No advanced topics, no frameworks |
| Stage 1 plan | Blended design, ten modules, about 280 hours |
| Checkpoints | Auto-graded after each of Modules 1-8, plus one live interview at the end of Stage 1 |
| Capstone review | A mentor reviews each project |
| Mentors | The course author at first, more as student numbers grow |
| Interview and review language | English or Russian, student's choice |
| Platform | GitHub: lessons in repositories, tests run by GitHub Actions |
| Website | VitePress static site on GitHub Pages |
| Course name | Programming from scratch with JavaScript |
| Repository | `programming-from-scratch-js`, public (needed for GitHub Pages on a free plan; `planning/` is public) |
| Student template | Public template repository `programming-from-scratch-js-exercises`, published from `exercises/` |
| Student progress tracking | Not needed at Stage 1 |
| Course languages | English and Russian |
| Development language | English |
| New terms | Explained at first mention, in course order across all modules, and added to the student glossary (`site/en/glossary.md`, `site/ru/glossary.md`). Lessons link the term to its entry. Entries have the term, a short plain explanation and a link to the introducing lesson. Russian entries also show the English term |
| Russian translation | Machine or AI draft, checked by a Russian-speaking developer |

## Risks
- Stage 1 alone does not make a student job-ready.
- The AI ban cannot be enforced technically. Explain the reason to students.
- Employers may expect juniors to use AI tools. Reconsider a short module at the end of Stage 2.
- Hour estimates are untested until the pilot.
