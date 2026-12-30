import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Programming from scratch with JavaScript',
  cleanUrls: true,
  // For GitHub Pages the base must match the repository name (set in B-04).
  base: '/programming-from-scratch-js/',
  locales: {
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      description: 'A self-paced course from zero to junior developer readiness.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Lessons', link: '/en/module-0/' },
          { text: 'Glossary', link: '/en/glossary' },
        ],
        sidebar: [
          {
            text: 'Module 0. Tools',
            items: [
              { text: 'Overview', link: '/en/module-0/' },
              { text: '0.1 How the course works', link: '/en/module-0/how-the-course-works' },
              { text: '0.2 Files, folders and the terminal', link: '/en/module-0/files-and-terminal' },
              { text: '0.3 Installing the tools', link: '/en/module-0/install-tools' },
              { text: '0.4 Running your first program', link: '/en/module-0/first-program' },
              { text: '0.5 Git basics, part 1', link: '/en/module-0/git-basics' },
              { text: '0.5 Git basics, part 2', link: '/en/module-0/publish-to-github' },
              { text: '0.6 Getting help', link: '/en/module-0/getting-help' },
              { text: 'Project: first repository', link: '/en/module-0/project' },
              { text: 'Solutions', link: '/en/module-0/solutions' },
            ],
          },
          {
            text: 'Module 1. Values, variables, conditions',
            items: [
              { text: 'Overview', link: '/en/module-1/' },
              { text: '1.1 What a program is', link: '/en/module-1/instructions-and-order' },
              { text: '1.2 Numbers, strings, booleans', link: '/en/module-1/values-and-types' },
              { text: '1.3 Variables', link: '/en/module-1/variables' },
              { text: '1.4 Expressions and operators', link: '/en/module-1/expressions' },
              { text: '1.5 Input and output', link: '/en/module-1/input-and-output' },
              { text: '1.6 Type conversion', link: '/en/module-1/type-conversion' },
              { text: '1.7 Comparisons and logic', link: '/en/module-1/comparisons' },
              { text: '1.8 Conditions', link: '/en/module-1/conditions' },
              { text: '1.9 Reading error messages', link: '/en/module-1/error-messages' },
              { text: 'Project: ticket price calculator', link: '/en/module-1/project' },
              { text: 'Checkpoint', link: '/en/module-1/checkpoint' },
              { text: 'Solutions', link: '/en/module-1/solutions' },
            ],
          },
        ],
      },
    },
    ru: {
      label: 'Русский',
      lang: 'ru',
      link: '/ru/',
      description: 'Самостоятельный курс: от нуля до готовности к работе junior-разработчиком.',
      themeConfig: {
        nav: [
          { text: 'Главная', link: '/ru/' },
          { text: 'Глоссарий', link: '/ru/glossary' },
        ],
        sidebar: [],
      },
    },
  },
})
