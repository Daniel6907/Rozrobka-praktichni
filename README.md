# ПР 2 — Адаптивна форма з медіа на CSS Flexbox (варіант 3: Upload / Post Creator)

Відкрити `index.html`. Файли: `index.html`, `styles.css`, `app.js`, `screenshots/`.

## Що реалізовано
- **Flexbox:** `.layout` (`display:flex; flex-wrap:wrap; gap:24px`) — форма і прев'ю в рядок, на вузьких екранах одна колонка; `.field` — вертикальний стек; `.row` і `.actions` — горизонтальні ряди з `gap`.
- **Семантика:** кожне поле має `<label for>` з тим самим `id`; прев'ю — `<figure>` + `<figcaption>`; заглушка — `<svg role="img" aria-label>`; кнопки `<button type="submit|reset">`; перемикач приватності — `<input type="checkbox" role="switch">`.
- **Нативна валідація:** `required`, `minlength`, `maxlength`, `type="email"`, `accept="image/*"`. JS лише показує прев'ю й повідомлення про успіх.
- **Стани:** `:hover`, `:focus-visible` (жовтий контур), `:user-invalid` / `:user-valid` (рамка червона/зелена).
- **Токени:** `:root` (`--bg`, `--surface`, `--accent`, `--error`, `--ok`…), значення збігаються з UI Kit у Figma.

## Перевірки
- Tab / Shift+Tab: назва → опис → категорія → email → файл → перемикач → «Скинути» → «Опублікувати»; Enter у полі викликає спробу відправки.
- Порожні обов'язкові поля → системні підказки браузера.
- W3C Nu HTML Checker: 0 помилок і 0 попереджень.
- Контраст усіх текстів ≥ 4.5:1 (див. висновок).
