// Обработка ссылок в Markdown:
//  • внутренние ссылки вида /ru/parents/ получают префикс сайта (base), чтобы работать на GitHub Pages;
//  • внешние ссылки получают rel="noopener noreferrer", значок и скрытую подпись «внешний сайт».
import { langFromFile } from './lang-from-file.mjs';

const EXTERNAL = { kk: 'сыртқы сайт', ru: 'внешний сайт', en: 'external site' };

function walk(node, visit) {
  if (node.type === 'element') visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

export function rehypeLinks({ base = '', site = '' } = {}) {
  return (tree, file) => {
    const lang = langFromFile(file);
    walk(tree, (node) => {
      if (node.tagName !== 'a') return;
      const href = String(node.properties?.href ?? '');

      if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith(`${base}/`)) {
        node.properties.href = `${base}${href}`;
        return;
      }

      if (/^https?:\/\//.test(href) && !href.startsWith(site + base)) {
        node.properties.rel = ['noopener', 'noreferrer'];
        const classes = node.properties.className ?? [];
        node.properties.className = [...classes, 'ext'];
        node.children.push({
          type: 'element',
          tagName: 'span',
          properties: { className: ['visually-hidden'] },
          children: [{ type: 'text', value: ` (${EXTERNAL[lang] ?? EXTERNAL.ru})` }],
        });
      }
    });
  };
}
