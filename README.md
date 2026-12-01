# ПР 3 — Сторінка музичного альбому (CSS Grid)

Варіант 2: Audio Release. Відкрити `index.html` у браузері (збірка не потрібна).

- **CSS Grid:** `.page` — `grid-template-areas` (header / cover+about / tracks / footer / player), `gap: 24px`; на ≤900px перебудовується в одну колонку.
- **Мультимедіа:** `<picture>` + WebP `srcset` (400/800/1200w) + JPG fallback, `loading="lazy"`; `<audio controls>` з `<source>` ogg + mp3; inline SVG (логотип, іконки).
- **Анімації:** `transition` (hover-рядки, кнопки, обкладинка), `@keyframes`: `pulse`, `bounce` (еквалайзер), `fade-up`.
- **Семантика:** `<figure>`/`<figcaption>`, `<table>` з `<caption>`, `<thead>`, кількома `<tbody>`, `<tfoot>`, `rowspan` і `colspan`; `aria-label` на кнопках; `prefers-reduced-motion`.
- Музика синтезована програмно (демо), виконавець вигаданий.

## ПР 3.1 — Веб-типографіка

- **Google Fonts (`<link>` у `<head>`):** Inter (основний текст) + Roboto Mono (цифри, тривалість).
- **Локальний шрифт (`@font-face`, папка `fonts/`):** Unbounded 500/700, підсети latin + cyrillic через `unicode-range`, `font-display: swap`, ліцензія OFL (`fonts/OFL-Unbounded.txt`). Використовується для H1–H3 та логотипа.
- **Fallback-стеки (змінні в `:root`):**
  - `--font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
  - `--font-heading: 'Unbounded', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`
  - `--font-mono: 'Roboto Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`
- **Мікротипографіка:** `--lh-body: 1.6` (висота рядка основного тексту); `--tracking-ui: 1px` + `text-transform: uppercase` для навігації, кнопок, бейджів, заголовків таблиці, підписів.
- Як змінити: `line-height` — змінна `--lh-body` (1.5–1.6); інтервал — `--tracking-ui` (0.5px–1.5px); шрифти — три змінні `--font-*`.
