/**
 * Коллекции контента.
 *
 * pages — тексты страниц: src/content/pages/<язык>/<страница>.md
 * news  — новости:        src/content/news/<язык>/<гггг-мм-дд-название>.md
 *
 * Поля в начале файла (frontmatter) проверяются при сборке:
 * если что-то забыли — сборка покажет, в каком файле ошибка.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    /** Заголовок страницы (h1) */
    title: z.string(),
    /** Описание для поисковиков (до ~160 символов) */
    description: z.string().max(200),
    /** Короткий вводный абзац под заголовком */
    lead: z.string().optional(),
    /** Дата последней проверки содержания (гггг-мм-дд) */
    checked: z.coerce.date().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    /** Дата публикации: 2026-12-21 */
    date: z.coerce.date(),
    /** Анонс для списка новостей (1–2 предложения) */
    summary: z.string().max(300),
    /** true — это образец; на сайте покажется плашка «Образец» */
    sample: z.boolean().default(false),
    /** true — черновик, на сайт не попадёт */
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, news };
