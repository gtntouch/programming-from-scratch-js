---
name: translate-ru
description: Create or update the Russian version of lessons and exercises from the English source. Use when asked to translate or sync the Russian content.
---

1. Read `planning/languages.md`. If Stage 1 English content is not frozen, say so before translating.
2. Translate `site/en/<path>` into `site/ru/<path>` with the same file name.
3. Keep code, identifiers, file names and commands unchanged. Translate prose, prompts and test messages.
4. Use `site/ru/glossary.md` as the single glossary: read it first, reuse its Russian terms, and add an entry for every entry in `site/en/glossary.md`. Keep the same `{#id}`, show the English term in brackets after the Russian one, and link to the Russian lesson. Link terms in lessons to `/ru/glossary#id`.
5. Build the site and run the tests.
6. List the translated files for the human checker. A draft is not final until a Russian-speaking developer checks it.
