---
name: write-module
description: Write or revise the lessons, exercises, tests, project and checkpoint of a Stage 1 module. Use when asked to write, draft or revise a module or lesson.
---

1. Read `planning/stage-1/module-N.md`, `planning/course-design.md` and `planning/languages.md`.
2. Check the topic lists of earlier modules only to know what the student has already learned. Read `site/en/glossary.md` to see which terms are already explained.
3. Write one topic at a time in `site/en/module-N/`: goal, explanation, short runnable example, exercises.
4. Exercises follow predict, run, fix, modify, write. Tests go in `exercises/module-N/` and use `node --test`.
5. Tests check values and behaviour, never message wording.
6. Write the project brief. Put checkpoint tasks and solutions in the private repository; if it is not available, ask.
7. Verify: run every example; run every test against a reference solution (must pass) and the starter code (must fail).
8. Check that nothing relies on a topic not yet taught, and that the workload fits the module's hours.
9. Glossary: explain each new term at its first mention in course order and link it to its entry (`/en/glossary#term`). Add the entry to `site/en/glossary.md` (term, short plain explanation, link to this lesson), in alphabetical order. A term in the glossary but introduced in a later lesson counts as unexplained.
10. Verify that no term is used before it is explained: list the technical terms in each lesson in order, and check that each is explained earlier in the same lesson or an earlier module, with a glossary entry.
