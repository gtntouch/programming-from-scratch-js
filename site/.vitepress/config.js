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
