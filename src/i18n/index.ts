/**
 * Переводы интерфейса и вспомогательные функции.
 * Тексты лежат в kk.json, ru.json, en.json — у всех трёх файлов одинаковые ключи.
 * Если ключа нет хотя бы в одном языке, сборка остановится с ошибкой — так не бывает непереведённых строк.
 */
import kk from './kk.json';
import ru from './ru.json';
import en from './en.json';

export const languages = ['kk', 'ru', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'kk';

/** Код языка для атрибута lang, Open Graph, hreflang и форматирования дат */
export const localeCode: Record<Lang, string> = { kk: 'kk-KZ', ru: 'ru-KZ', en: 'en-GB' };
export const ogLocale: Record<Lang, string> = { kk: 'kk_KZ', ru: 'ru_RU', en: 'en_GB' };

const dictionaries: Record<Lang, Record<string, unknown>> = { kk, ru, en };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (languages as readonly string[]).includes(value);
}

/**
 * Перевод по ключу: t('ru', 'nav.about') → «О школе».
 * Переменные: t('ru', 'year.days', { n: 7 }) → «7 дней».
 */
export function t(lang: Lang, key: string, vars: Record<string, string | number> = {}): string {
  const value = key.split('.').reduce<unknown>(
    (obj, part) => (obj && typeof obj === 'object' ? (obj as Record<string, unknown>)[part] : undefined),
    dictionaries[lang],
  );
  if (typeof value !== 'string') {
    throw new Error(`[i18n] Нет перевода «${key}» для языка «${lang}»`);
  }
  return value.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
}

/** Возвращает функцию перевода для одного языка: const tr = useT('kk'); tr('nav.about') */
export function useT(lang: Lang) {
  return (key: string, vars?: Record<string, string | number>) => t(lang, key, vars);
}

/** Базовый путь сайта, например «/-16school-website/» */
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/**
 * Внутренняя ссылка с учётом base и языка.
 * url('kk', 'parents') → «/-16school-website/kk/parents/»
 * url('ru')            → «/-16school-website/ru/»
 */
export function url(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${BASE}${lang}/${clean ? `${clean}/` : ''}`;
}

/** Ссылка на файл из папки public/: asset('fonts/OFL-PT-Sans.txt') */
export function asset(path: string): string {
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

/** Дата в формате языка: «28 декабря 2026 г.», «2026 ж. 28 желтоқсан», «28 December 2026» */
export function formatDate(iso: string | Date, lang: Lang, withYear = true): string {
  const date = typeof iso === 'string' ? new Date(`${iso}T00:00:00Z`) : iso;
  return new Intl.DateTimeFormat(localeCode[lang], {
    day: 'numeric',
    month: 'long',
    ...(withYear ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(date);
}

/** Число с пробелом-разделителем тысяч: 3000 → «3 000» (неразрывный пробел) */
export function formatNumber(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}
