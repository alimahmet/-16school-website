// Определяет язык Markdown-файла по папке: src/content/pages/kk/about.md → 'kk'.
export function langFromFile(file) {
  const path = String(file?.path ?? file?.history?.[0] ?? '');
  const match = path.match(/[\\/](kk|ru|en)[\\/][^\\/]+\.md$/);
  return match ? match[1] : 'ru';
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
