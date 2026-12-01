# ПР 3.1 — Веб-типографіка (оновлення макета з ПР 3)

Відкрити `index.html` у браузері. Для Google Fonts потрібен інтернет; локальний шрифт працює й офлайн.

## Шрифти
| Роль | Шрифт | Джерело |
|---|---|---|
| Основний текст | Inter 400/600/700 | Google Fonts, `<link>` у `<head>` |
| Кнопки, навігація, бейджі | Montserrat 600/700 | Google Fonts, `<link>` у `<head>` |
| H1–H3 і логотип | Unbounded (variable, OFL) | локально, `@font-face`, `fonts/` |

## Fallback-стеки (CSS-змінні в `:root`)
- `--font-body`: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
- `--font-ui`: `'Montserrat', 'Inter', system-ui, -apple-system, sans-serif`
- `--font-heading`: `'Unbounded', 'Montserrat', 'Inter', system-ui, sans-serif`

## Мікротипографіка — де змінювати
- `--lh-body: 1.6` — line-height основного тексту (діапазон 1.5–1.6).
- `--ls-ui: 1px` — letter-spacing навігації, кнопок, підписів (0.5–1.5px).
- `--ls-tag: 1.2px` — letter-spacing бейджів/тегів.
- `--ls-thead: 0.5px` — letter-spacing шапки таблиці.
- `text-transform: uppercase` стоїть у `.nav a`, `.btn`, `.tag`, `.about__artist`, `.player__label`, `thead th`.
