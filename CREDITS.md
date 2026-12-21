# CREDITS.md — источники шрифтов, иконок и изображений

Каждое изображение, шрифт или иконка на сайте должны быть записаны здесь: источник, автор, лицензия.

## Шрифты

| Шрифт | Автор | Лицензия | Где лежит |
| --- | --- | --- | --- |
| PT Sans (400, 400 italic, 700) | ParaType | SIL Open Font License 1.1 | `public/fonts/pt-sans-*.woff2`, лицензия: `public/fonts/OFL-PT-Sans.txt` |
| PT Serif (400, 700) | ParaType | SIL Open Font License 1.1 | `public/fonts/pt-serif-*.woff2`, лицензия: `public/fonts/OFL-PT-Serif.txt` |

Файлы шрифтов взяты из пакетов [@fontsource/pt-sans](https://fontsource.org/fonts/pt-sans) и [@fontsource/pt-serif](https://fontsource.org/fonts/pt-serif) (подмножества latin, cyrillic, cyrillic-ext). Наличие казахских букв ә ғ қ ң ө ұ ү һ і проверено в самих файлах шрифтов (fontTools) и на скриншотах.

## Иконки

| Набор | Автор | Лицензия | Использование |
| --- | --- | --- | --- |
| [Tabler Icons](https://tabler.io/icons) | Paweł Kuna и участники | MIT | Иконки телефона, почты, карты, меню, печати, стрелки, внешней ссылки (`src/components/Icon.astro`, `src/styles/global.css`) |

## Изображения

| Файл | Что это | Источник / автор | Права |
| --- | --- | --- | --- |
| `src/assets/theonly.png` | Логотип школы | Школа-лицей №16 | Принадлежит школе. Используется без изменений (только уменьшается при сборке) |
| `public/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png` | Иконки сайта | Получены из логотипа скриптом `scripts/make-icons.mjs` | Как у логотипа |
| `public/og-image.png` | Картинка для соцсетей | Логотип на фирменном синем фоне (`scripts/make-icons.mjs`) | Как у логотипа |

Фотографий на сайте пока нет. Перед добавлением фото: см. правила в [README.md](README.md#правила-о-фотографиях-и-персональных-данных).

## Программы (используются при сборке, в сайт не попадают)

Astro (MIT), @astrojs/sitemap (MIT), @astrojs/markdown-remark (MIT), sharp (Apache-2.0), linkinator (MIT).
