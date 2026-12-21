// Превращает заглушки в Markdown в аккуратную пометку на странице.
//
// В тексте пишем:          [УТОЧНИТЬ: год открытия школы]
// На странице получится:   «Уточняется — год открытия школы» (на языке страницы)
//
// Найти все заглушки в проекте: npm run todo
import { langFromFile, escapeHtml } from './lang-from-file.mjs';

const LABEL = { kk: 'Нақтыланады', ru: 'Уточняется', en: 'To be confirmed' };
const PATTERN = /\[УТОЧНИТЬ(?::\s*([^\]]*))?\]/g;

export function todoHtml(lang, note) {
  const label = LABEL[lang] ?? LABEL.ru;
  const noteHtml = note ? `<span class="todo__note">${escapeHtml(note.trim())}</span>` : '';
  return `<span class="todo"><span class="todo__label">${label}</span>${noteHtml}</span>`;
}

function splitText(value, lang) {
  const parts = [];
  let last = 0;
  for (const match of value.matchAll(PATTERN)) {
    if (match.index > last) parts.push({ type: 'text', value: value.slice(last, match.index) });
    parts.push({ type: 'html', value: todoHtml(lang, match[1]) });
    last = match.index + match[0].length;
  }
  if (last < value.length) parts.push({ type: 'text', value: value.slice(last) });
  return parts;
}

function walk(node, lang) {
  if (!node.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text' && child.value.includes('[УТОЧНИТЬ')) {
      next.push(...splitText(child.value, lang));
    } else {
      walk(child, lang);
      next.push(child);
    }
  }
  node.children = next;
}

export function remarkTodo() {
  return (tree, file) => walk(tree, langFromFile(file));
}
