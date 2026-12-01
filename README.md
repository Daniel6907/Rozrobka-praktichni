# ПР 6 — Screen States та дизайн-токени (Nova Tide)

Демонстраційна сторінка на **чистому HTML/CSS/JS** без бібліотек.

- **Базовий рівень:** екран «Медіатека» з чотирма станами (`loading`, `content`, `empty`, `error`), панелью тестування станів і функцією `renderState(stateName)`.
- **Альтернативний рівень:** `tokens.css` на три рівні (Primitive → Semantic → Component), екран «UI-Kit» з кнопками, полями й карткою в станах Default / Hover / Focus / Disabled / Error, перемикач світлої та темної теми.
- Висновок, відповіді на контрольні питання і сценарій захисту: [`PR6-vysnovok-i-shpargalka.md`](PR6-vysnovok-i-shpargalka.md).

## Запуск

Відкрити `index.html` у браузері (або `python -m http.server 8000` і http://localhost:8000/).

## Розгортання на GitHub Pages

1. Створити публічний репозиторій і залити вміст цієї папки в корінь.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. Через 1–2 хвилини сторінка буде на `https://<користувач>.github.io/<репозиторій>/`.

## Структура

```
index.html   екран «Медіатека» + екран «UI-Kit» (hash-маршрути #library, #uikit)
tokens.css   усі токени: примітиви, семантика (світла/темна), компоненти
styles.css   стилі компонентів: лише var(...), жодних HEX/RGB/px
theme.js     початкова тема до відмалювання (без блимання)
app.js       стани, State Switcher, фільтр, видалення, тема, маршрути
```

## Дотримання обмежень

| Вимога | Як виконано |
|---|---|
| Без бібліотек | Vanilla JS ES6+, CSS Custom Properties |
| Без `element.style` | видимість лише через `classList.toggle('is-hidden')`, тема лише через `data-theme` |
| `<button>` та `<label>` | усі дії це `<button>`, усі поля мають `<label for>` |
| Консоль без помилок | перевірено Playwright на всіх станах і темах |
| Без HEX/px у styles.css | перевірено пошуком по файлу (виняток: breakpoints у `@media`) |

Музика і виконавець вигадані.
