# ПР 1 — Інтерактивний UI-компонент: Audio Track Card (варіант 3)

Відкрити `index.html` у браузері. Файли: `index.html`, `styles.css`, `app.js`, `screenshots/`.

## Figma ↔ код (однакові значення)
| Токен | Figma (Variables) | CSS (`:root`) |
|---|---|---|
| Background | `#0F1220` | `--bg` |
| Surface | `#181C2E` | `--surface` |
| Text | `#F2F4FA` | `--text` |
| Accent | `#8FA8FF` | `--accent` |
| Title | Inter Bold 18/130% | `--title-*` |
| Body | Inter Regular 15/150% | `--body-*` |

Компонент у Figma: Auto Layout (horizontal: cover + vertical stack: meta / timeline), gap 16, padding 16; Component Variants `State=Paused` і `State=Playing`.

## Семантика
`<article aria-labelledby>`, `<h2>`, кнопка `<button type="button" aria-label aria-pressed>`, `<input type="range">` з прихованим `<label>`, `<time datetime>`, SVG-іконки з `aria-hidden`.

## Перевірки
- Tab: кнопка Play → повзунок; чіткий жовтий контур `:focus-visible`.
- Контраст: Text/Surface 15.4:1, muted/Surface 8.9:1, кнопка on-accent/accent 8.2:1 (мінімум 4.5:1).
- W3C Nu HTML Checker: 0 помилок і 0 попереджень.
- Компонент гумовий: від 320px до 720px, на ≤420px стає вертикальним.
