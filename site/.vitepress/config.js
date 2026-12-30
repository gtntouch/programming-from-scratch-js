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
              { text: '0.3 Set up your computer', link: '/en/module-0/setup' },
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
          { text: 'Уроки', link: '/ru/module-0/' },
          { text: 'Глоссарий', link: '/ru/glossary' },
        ],
        sidebar: [
          {
            text: 'Модуль 0. Инструменты',
            items: [
              { text: 'Обзор', link: '/ru/module-0/' },
              { text: '0.1 Как устроен курс', link: '/ru/module-0/how-the-course-works' },
              { text: '0.2 Файлы, папки и терминал', link: '/ru/module-0/files-and-terminal' },
              { text: '0.3 Настройка компьютера', link: '/ru/module-0/setup' },
              { text: '0.4 Запуск первой программы', link: '/ru/module-0/first-program' },
              { text: '0.5 Основы Git, часть 1: сохраняем работу', link: '/ru/module-0/git-basics' },
              { text: '0.5 Основы Git, часть 2: публикуем на GitHub', link: '/ru/module-0/publish-to-github' },
              { text: '0.6 Как просить о помощи и читать документацию', link: '/ru/module-0/getting-help' },
              { text: 'Проект: первый репозиторий', link: '/ru/module-0/project' },
              { text: 'Решения', link: '/ru/module-0/solutions' },
            ],
          },
          {
            text: 'Модуль 1. Значения, переменные, условия',
            items: [
              { text: 'Обзор', link: '/ru/module-1/' },
              { text: '1.1 Что такое программа', link: '/ru/module-1/instructions-and-order' },
              { text: '1.2 Числа, строки, логические значения', link: '/ru/module-1/values-and-types' },
              { text: '1.3 Переменные', link: '/ru/module-1/variables' },
              { text: '1.4 Выражения и операторы', link: '/ru/module-1/expressions' },
              { text: '1.5 Ввод и вывод', link: '/ru/module-1/input-and-output' },
              { text: '1.6 Преобразование типов и особые значения', link: '/ru/module-1/type-conversion' },
              { text: '1.7 Сравнения и логические операторы', link: '/ru/module-1/comparisons' },
              { text: '1.8 Условия: if, else, switch', link: '/ru/module-1/conditions' },
              { text: '1.9 Как читать сообщения об ошибках', link: '/ru/module-1/error-messages' },
              { text: 'Проект: калькулятор цены билета', link: '/ru/module-1/project' },
              { text: 'Контрольная точка', link: '/ru/module-1/checkpoint' },
              { text: 'Решения', link: '/ru/module-1/solutions' },
            ],
          },
        ],
        outline: { label: 'На этой странице' },
        docFooter: { prev: 'Назад', next: 'Дальше' },
        sidebarMenuLabel: 'Меню',
        returnToTopLabel: 'Наверх',
        langMenuLabel: 'Сменить язык',
        darkModeSwitchLabel: 'Оформление',
        lightModeSwitchTitle: 'Светлая тема',
        darkModeSwitchTitle: 'Тёмная тема',
      },
    },
  },
})
