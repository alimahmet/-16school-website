/**
 * Пункты меню. slug — адрес страницы (одинаковый для всех языков), key — ключ перевода в src/i18n/*.json.
 */
export const mainNav = [
  { slug: 'about', key: 'nav.about' },
  { slug: 'education', key: 'nav.education' },
  { slug: 'admission', key: 'nav.admission' },
  { slug: 'parents', key: 'nav.parents' },
  { slug: 'students', key: 'nav.students' },
  { slug: 'news', key: 'nav.news' },
  { slug: 'contacts', key: 'nav.contacts' },
] as const;

/** Дополнительные страницы — только в подвале */
export const infoNav = [
  { slug: 'links', key: 'nav.links' },
  { slug: 'about-site', key: 'nav.aboutSite' },
] as const;

/**
 * Текстовые страницы, которые строит src/pages/[lang]/[page].astro из src/content/pages/<язык>/<slug>.md.
 * («Контакты», «Новости» и «Полезные ссылки» имеют свои отдельные шаблоны.)
 */
export const textPages = ['about', 'education', 'admission', 'parents', 'students', 'about-site'] as const;
export type TextPage = (typeof textPages)[number];
