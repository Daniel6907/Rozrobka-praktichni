# ПР 5 — MPA проти SPA (Nova Tide)

Демонстраційна сторінка альбому: **SPA на чистому JavaScript** (хеш-маршрутизація, `hashchange`) і **MPA-версія** для порівняння.

- SPA: `index.html` — три розділи (`Каталог`, `Про проєкт`, `Зворотний зв'язок`) на одній сторінці.
- MPA: `mpa/index.html`, `mpa/details.html`, `mpa/feedback.html` — ті самі розділи як окремі документи.
- У шапці обох версій: `<audio controls>` і таймер сесії (`setInterval`): за ними видно, чи зберігається стан при переходах.
- Висновок, мережевий аудит і відповіді на контрольні питання: [`PR5-vysnovok-i-shpargalka.md`](PR5-vysnovok-i-shpargalka.md).

## Запуск локально

Відкрити `index.html` у браузері або, щоб бачити запити в DevTools як на сервері:

```bash
python -m http.server 8000
# http://localhost:8000/index.html      (SPA)
# http://localhost:8000/mpa/index.html  (MPA)
```

## Розгортання на GitHub Pages

1. Створити публічний репозиторій і залити весь вміст цієї папки в корінь (`index.html` має лежати в корені разом із `assets/` та `fonts/`).
2. Settings → Pages → Source: *Deploy from a branch* → гілка `main`, папка `/ (root)` → Save.
3. Через 1–2 хвилини сторінка буде за адресою `https://<користувач>.github.io/<репозиторій>/`.

## Структура

```
index.html   app.js   styles.css
mpa/         index.html  details.html  feedback.html
assets/      обкладинка (WebP + JPG), 5 треків (OGG + MP3)
fonts/       Unbounded (OFL) для заголовків
```

Музика синтезована програмно, виконавець вигаданий.
