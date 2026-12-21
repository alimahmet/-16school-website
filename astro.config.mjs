// Настройки сборки сайта.
// Адрес сайта: https://alimahmet.github.io/-16school-website/
// Если сайт переедет на другой адрес — поменяйте SITE и BASE ниже (и больше нигде).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkTodo } from './src/plugins/remark-todo.mjs';
import { rehypeLinks } from './src/plugins/rehype-links.mjs';

const SITE = 'https://alimahmet.github.io';
const BASE = '/-16school-website';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Языки: казахский — основной. Все адреса начинаются с /kk/, /ru/ или /en/.
  i18n: {
    locales: ['kk', 'ru', 'en'],
    defaultLocale: 'kk',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'kk',
        locales: { kk: 'kk-KZ', ru: 'ru-KZ', en: 'en' },
      },
      // Корневая страница-переадресация в карту сайта не нужна.
      filter: (page) => page !== `${SITE}${BASE}/`,
    }),
  ],

  // Markdown: свои плагины — заглушки [УТОЧНИТЬ] и обработка ссылок (см. src/plugins/).
  // smartypants выключен, чтобы не появлялись английские кавычки в казахском и русском тексте.
  markdown: {
    processor: unified({
      remarkPlugins: [remarkTodo],
      rehypePlugins: [[rehypeLinks, { base: BASE, site: SITE }]],
      smartypants: false,
    }),
  },
});
