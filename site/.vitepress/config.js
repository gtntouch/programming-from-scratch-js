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
          { text: 'Glossary', link: '/en/glossary' },
        ],
        sidebar: [],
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
