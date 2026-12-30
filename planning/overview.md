# Overview

We are creating a self-paced course that teaches university students to program from scratch in JavaScript.
The goal is readiness for a junior developer job. The focus is programming itself, not frameworks or specialised topics.

- **Stage 1, programming (about 280 hours):** core language, decomposition, debugging, testing, Git.
- **Stage 2, job readiness (hours not estimated):** see `stage-2.md`.

## Decisions

| Topic | Decision |
| --- | --- |
| Programming language | JavaScript |
| Audience | Motivated university students |
| Format | Self-paced |
| Assessment | Honest self-study: no exam, no certificate, no strict control. Students check themselves, and nothing blocks their progress |
| AI assistants | Banned for students, for the sake of their own learning |
| Stage 1 scope | No advanced topics, no frameworks |
| Stage 1 plan | Blended design, ten modules, about 280 hours |
| Checkpoints | Self-checks after each of Modules 1-8, with a suggested time limit. They do not block progress, and they say what to review if the student struggles |
| Reference solutions | Published, separate from the tasks, with advice to try first |
| Practice interview | Optional, live, at the end of Stage 1 |
| Capstone review | By a mentor, optional, on request |
| Mentors | The course author at first, more if requests grow |
| Interview and review language | English or Russian, student's choice |
| Platform | GitHub: lessons in repositories, tests run by GitHub Actions |
| Website | VitePress static site on GitHub Pages |
| Course name | Programming from scratch with JavaScript |
| Repository | `programming-from-scratch-js`, public (needed for GitHub Pages on a free plan; `planning/` is public) |
| Student template | Public template repository `programming-from-scratch-js-exercises`, published from `exercises/` |
| Exercise updates | One template for all modules. Exercises are published before the pilot or launch that needs them, so students copy it once. Later corrections are replaced by hand, file by file. If the pilot shows that corrections are frequent, consider a fork instead |
| Student progress tracking | Not needed at Stage 1 |
| Course languages | English and Russian |
| Development language | English |
| New terms | Explained at first mention, in course order across all modules, and added to the student glossary (`site/en/glossary.md`, `site/ru/glossary.md`). Lessons link the term to its entry. Entries have the term, a short plain explanation and a link to the introducing lesson. Russian entries also show the English term |
| Russian translation | Machine or AI draft, checked by a Russian-speaking developer |
| Pilot exception for Russian | For the early pilot only, Modules 0 and 1 are also translated into Russian, before the English text is frozen. The plan in `languages.md` stays as it is for everything else. During the pilot, corrections go into both languages. Russian exercise tasks are in `README.ru.md` next to `README.md`; exercise code, test names and required answers such as `yes` stay English |

## Risks
- Stage 1 alone does not make a student job-ready.
- The AI ban relies on honesty. Explain to students that it is there for their own learning.
- Employers may expect juniors to use AI tools. Reconsider a short module at the end of Stage 2.
- Hour estimates are untested until the pilot.
