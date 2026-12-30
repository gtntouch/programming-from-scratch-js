---
name: write-module
description: Write or revise the lessons, exercises, tests, project and checkpoint of a Stage 1 module. Use when asked to write, draft or revise a module or lesson.
---

1. Read `planning/stage-1/module-N.md`, `planning/course-design.md` and `planning/languages.md`.
2. Check the topic lists of earlier modules only to know what the student has already learned. Read `site/en/glossary.md` to see which terms are already explained.
3. Write one topic at a time in `site/en/module-N/`: goal, explanation, short runnable example, exercises.
4. Exercises follow predict, run, fix, modify, write. Tests go in `exercises/module-N/` and use `node --test`.
5. Tests check values and behaviour, never message wording.
6. Write the project brief and, for Modules 1-8, the checkpoint in `exercises/module-N/checkpoint/`: a self-check with a suggested time limit that does not block progress. For each task, name the lessons to review if the student struggles.
7. Put reference solutions in `solutions/module-N/`, with the same folder names as in `exercises/module-N/`. Include them in `site/en/module-N/solutions.md`, which starts with advice to try first. Link to that page from the lessons; never put a solution next to its task.
8. Verify: run every example; run every test against the files in `solutions/module-N/` (must pass) and the starter code (must fail).
9. Check that nothing relies on a topic not yet taught, and that the workload fits the module's hours.
10. Glossary: explain each new term at its first mention in course order and link it to its entry (`/en/glossary#term`). Add the entry to `site/en/glossary.md` (term, short plain explanation, link to this lesson), in alphabetical order. A term in the glossary but introduced in a later lesson counts as unexplained.
11. Verify that no term is used before it is explained: list the technical terms in each lesson in order, and check that each is explained earlier in the same lesson or an earlier module, with a glossary entry.
