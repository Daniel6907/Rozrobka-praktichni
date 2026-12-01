# ПР 8 — Bubble.io: Task Manager (інструкція, чекліст, відповіді)

Предметна область: **Трекер завдань** (як у завданні: сутність `Task`). Робиться руками в редакторі Bubble, орієнтовно 40–60 хвилин. Назви кнопок у Bubble інколи трохи змінюються, але порядок вкладок (Design → Workflow → Data → Styles → Settings) однаковий.

## Підсумок: що має бути в кінці

| Що | Значення |
|---|---|
| Додаток | `task-tracker-pr8` (blank page, без AI, без шаблонів) |
| Палітра (Style Variables) | Primary `#2B6CB0`, Primary Light `#EBF8FF`, Neutral Dark `#1A202C`, Neutral Light `#F7FAFC`, Border Color `#E2E8F0`, **Disabled `#CBD5E0`** (див. примітку) |
| Стилі елементів | Heading 1, Body Regular, Primary Button, Standard Input (+ Standard Multiline Input) |
| База даних | `Task`: Title (text), Description (text), Priority_Num (number), IsCompleted (yes/no) + 3 тестові записи |
| UI | Form Container, Repeating Group, Group Card, Group Empty State |
| Workflows | Create, Delete, валідація (Conditional на кнопці) |
| Результат для здачі | Preview URL **або** скріншоти (список у розділі 6) |

> **Примітка про колір `#CBD5E0`.** Умова забороняє вписувати кольори прямо в елементи (вимога 2), але для неактивної кнопки дає `#CBD5E0`. Тому додай його як шосту змінну `Disabled` у Styles і вибирай у Conditional саме її. Так не порушується централізація стилів.

---

## 1. Створення проєкту

1. Зайди на bubble.io, увійди або зареєструйся (безкоштовний план).
2. **Create a new app** → назва `task-tracker-pr8`. Якщо пропонують «Build with AI» або шаблони, відмовся і вибери **Start with a blank page** (або «Skip» / «I'll start from scratch»).
3. Відкриється редактор. Зліва вертикальні вкладки: Design, Workflow, Data, Styles, Plugins, Settings.

## 2. Styles → Style Variables (дизайн-система)

**Кольори.** Styles → Style variables → Colors → **+ Add a new color**:

| Ім'я | HEX |
|---|---|
| Primary | `#2B6CB0` |
| Primary Light | `#EBF8FF` |
| Neutral Dark | `#1A202C` |
| Neutral Light | `#F7FAFC` |
| Border Color | `#E2E8F0` |
| Disabled | `#CBD5E0` |

**Шрифт за замовчуванням:** там само (Fonts) або Settings → General: Default font = **Inter**.

**Стилі елементів.** Styles → **Add a new style**. Стиль у Bubble прив'язаний до типу елемента, тому для кожного типу окремий:

| Стиль (ім'я) | Тип елемента | Налаштування |
|---|---|---|
| `Heading 1` | Text | Font Inter, size 24, weight Semi-Bold (600), color Neutral Dark |
| `Body Regular` | Text | Inter, 14, Regular, color Neutral Dark |
| `Primary Button` | Button | Background Primary, text color White, font Inter 14, Border radius 6 |
| `Standard Input` | Input | Border 1 px solid Border Color, padding 8 (верх/низ) і 12 (ліво/право), у стані **Focus** (Conditional «When this input is focused» або вкладка Focus) border color Primary |
| `Standard Multiline Input` | MultilineInput | ті самі значення, що й у Standard Input |

Колір для всіх полів обирай зі списку змінних, а не вводь HEX вручну.

## 3. Data → Data types

1. Data → Data types → **New type** → `Task` → Create.
2. **Create a new field** чотири рази:

| Field name | Field type |
|---|---|
| Title | text |
| Description | text |
| Priority_Num | number |
| IsCompleted | yes / no |

3. **App data** → вибрати `Task` → **New entry**. Додай 3 записи (наприклад):
   - Title `Підготувати звіт`, Description `Оформити ПР 8`, Priority_Num `1`, IsCompleted ні
   - Title `Перевірити Lighthouse`, Description `Усі категорії 100`, Priority_Num `2`, IsCompleted ні
   - Title `Залити на GitHub`, Description `Pages і README`, Priority_Num `3`, IsCompleted так
4. **Обов'язково: Data → Privacy.** Для `Task` додай правило, яке дозволяє всім (Everyone / «Everyone else»): *Find this in searches* і *View all fields*. Без цього Repeating Group буде порожнім у Preview для гостя (найчастіша причина «нічого не відображається»).

## 4. Design: сторінка і структура

Відкрий вкладку **Design** → сторінка `index`.

### 4.1 Сторінка
- Клацни порожнє місце сторінки (Page properties) → вкладка **Layout** (або Appearance): **Container layout = Column**, вирівнювання по центру.
- Ширина (Width) **100 %**, **Max width = 960 px** (Set a max width). Вміст відцентрований.

### 4.2 Заголовок
- **Text**: «Трекер завдань», Style = `Heading 1`.

### 4.3 Form Container
- Додай **Group**, ім'я `Form Container`. Layout: **Column**, **Gap space = 12**.
- Усередині:
  1. **Input** `Input Title`: Placeholder «Введіть назву...», Style = `Standard Input`.
  2. **MultilineInput** `Multiline Input Description`: Placeholder «Введіть опис...», Style = `Standard Multiline Input`.
  3. **Button** `Button Add Record`: Text «Додати», Style = `Primary Button`.

### 4.4 Repeating Group
- Додай **Repeating Group** `RepeatingGroup Task`. Layout: **Column** (один стовпець).
- **Type of content** = `Task`.
- **Data source** = `Do a search for Tasks`, Sort by `Created Date`, descending (щоб нові були зверху).
- У першій комірці (Cell) створи **Group** `Group Card`, Layout **Row**, Gap приблизно 12:
  - **Text**: `Current cell's Task's Title`, Style = `Body Regular`;
  - **Text**: `Current cell's Task's Description`, Style = `Body Regular`;
  - **Icon** `Icon Delete` (іконка кошика / «delete»; використовуй безкоштовну з вбудованих). Назви елемент саме `Icon Delete`.

### 4.5 Empty State
- Під Repeating Group додай **Group** `Group Empty State`, всередині **Text** «Записи відсутні» (Style = `Body Regular`).
- У вкладці **Layout/Appearance** групи: **зніми** «This element is visible on page load», **постав** «Collapse when hidden».
- Вкладка **Conditional** → **Define another condition**:
  `When RepeatingGroup Task's List of Tasks:count is 0` → **This element is visible = yes (checked)**.

## 5. Workflow

Вкладка **Workflow** (або клік «Start/Edit workflow» на елементі).

### 5.1 Створення запису
- **Event:** `Button Add Record is clicked`.
- **Only when:** `Input Title's value is not empty`.
- **Action 1:** *Data (Things) → Create a new thing…* → Type `Task`; Title = `Input Title's value`; Description = `Multiline Input Description's value`; IsCompleted = no; Priority_Num = 1 (за бажанням).
- **Action 2:** *Element Actions → Reset relevant inputs* (скидає поля введення).

### 5.2 Видалення запису
- **Event:** `Icon Delete is clicked`.
- **Action 1:** *Data (Things) → Delete a thing…* → Thing to delete = `Current cell's Task`.

### 5.3 Валідація (Conditional на кнопці)
- Design → `Button Add Record` → **Conditional** → Define another condition:
  `When Input Title's value is empty` → **This element is clickable = unchecked** і **Background color = Disabled** (змінна `#CBD5E0`).
- За бажанням: у `Primary Button`-кнопці ще Conditional «When this element is hovered» → темніший колір (для Hover).

## 6. Доступ (обов'язково для оцінювання)

Settings → General → **Application visibility** (у новому інтерфейсі «Make app public»): поставити так, щоб застосунок **не вимагав входу** (Public).
Потім у редакторі натисни **Preview** (угорі справа). Preview URL має вигляд `https://<ім'я>.bubbleapps.io/version-test/` і має відкриватися в анонімній вкладці. Це і є посилання для здачі.

## 7. Тест-план (проведи й роби скріншоти)

| № | Перевірка | Очікувано |
|---|---|---|
| 1 | Відкрити Preview | Видно 3 тестові записи |
| 2 | Поле «Назва» порожнє | Кнопка «Додати» сіра й не натискається |
| 3 | Ввести назву й опис → «Додати» | Новий запис зверху, поля очистились |
| 4 | Натиснути іконку видалення | Запис зник |
| 5 | Видалити всі | З'являється «Записи відсутні» |
| 6 | Додати запис при порожньому списку | «Записи відсутні» зникає |
| 7 | Відкрити Preview у вікні інкогніто | Працює без входу |

## 8. Скріншоти для здачі (якщо немає Preview URL або як додаток до нього)

1. Styles: змінні кольорів і список стилів елементів.
2. Data → Data types: `Task` з 4 полями.
3. App data: 2–3 записи.
4. Data → Privacy: правило для Task.
5. Design: загальний вигляд сторінки з Form Container, Repeating Group і Empty State (видно структуру в Element tree).
6. Conditional для Group Empty State і для Button Add Record.
7. Workflow: Create (з Only when і двома діями) та Delete.
8. Preview: список, порожній стан, неактивна кнопка.
9. Settings → General → Application visibility.

---

## Відповіді на контрольні питання

**1. Традиційна розробка (HTML/CSS/JS) проти No-Code Bubble.io.**
*Швидкість прототипу:* у Bubble прототип з базою даних, формою й логікою збирається за годину, без налаштування середовища, сервера, бази й хостингу (все вбудоване). У класичній розробці це десятки годин: розмітка, стилі, бекенд, БД, деплой. *Гнучкість архітектури:* у коді можна зробити будь-що (власні алгоритми, довільна архітектура, будь-які бібліотеки). У Bubble ти обмежений тим, що надає платформа: елементами, діями, плагінами та API Connector. *Підтримка:* код у git можна рев'ювити, версіонувати, тестувати, переносити між хостингами. У Bubble логіка прихована в редакторі, діфи й рев'ю складніші, а проєкт прив'язаний до платформи. Висновок: Bubble добре для MVP та внутрішніх інструментів, а традиційний код для складних і довготривалих продуктів.

**2. Дизайн-токени у Bubble через Styles.**
Вкладка Styles містить **Style Variables** (кольори, шрифти: аналог CSS Custom Properties/токенів) і **Styles елементів** (аналог CSS-класів, що посилаються на ці змінні). Елемент у Design посилається на стиль, а стиль на змінну. Якщо змінити `Primary` в одному місці, оновляться всі кнопки й акценти по всьому застосунку. Це дає масштабованість і консистентність: нові сторінки автоматично мають однаковий вигляд, а ребрендинг робиться за хвилини. Пряме редагування кольорів у кожному елементі це «захардкоджені значення», тому воно заборонене в завданні (так само, як HEX у styles.css мав бути лише в tokens.css у ПР 6).

**3. Як працює Repeating Group і аналогія з `.map()`.**
Repeating Group отримує **список даних** (результат `Do a search for Task`) і для **кожного елемента** списку створює копію комірки (Cell), у якій `Current cell's Task` вказує на поточний елемент. Тобто це шаблон, який «розмножується» по масиву даних. Аналог у React: `tasks.map(task => <Card key={task.id} title={task.title} />)`: масив даних перетворюється на масив елементів інтерфейсу. Додатково Repeating Group реактивний: коли в БД з'являється або зникає запис, список оновлюється сам (подібно до ререндеру при зміні стану), а підвантаження великих списків робиться пагінацією / «Load more».

**4. Керування станами через Conditional.**
У Conditional ти описуєш **правило «коли умова істинна, то змінити властивість»**: наприклад, `When RepeatingGroup's list:count is 0 → visible = yes`. Властивості автоматично повертаються до початкових значень, коли умова стає хибною. Тобто опис *що має бути* (декларативно), а не *як це змінити* (імперативно: `if (...) element.style.display = ...; else ...`). Так само працюють Disabled (`When Input's value is empty → clickable = no`, фон сірий) та Hover (`When this element is hovered`). Це аналог реактивного UI: інтерфейс є функцією від стану, як і з класами `.is-hidden` та токенами в ПР 6, але без коду.

**5. Обмеження й ризики No-Code платформ.**
*Vendor lock-in:* застосунок не можна експортувати як код, перенесення означає переписування з нуля; ціни, умови й навіть існування платформи контролює вендор. *Продуктивність:* вибірки на великих обсягах даних повільні, оптимізація обмежена (немає індексів, складних запитів, кешування на твоєму боці, ліміти workload units), складні пошуки роблять на стороні клієнта нестійкими. *Кастомізація:* складні каскадні стилі, анімації, нестандартні алгоритми, інтеграції реалізовуються через плагіни, API Connector або кастомний JS, що ускладнює підтримку. *Додатково:* складне тестування й CI/CD, безпека залежить від правил приватності (як-от Privacy rules), які легко налаштувати неправильно, а також вартість зростає з навантаженням.

---

## Висновок по роботі (чернетка, переформулюй зі своїх слів)

У роботі я створив прототип трекера завдань на платформі Bubble.io без написання коду. Я налаштував дизайн-систему у вкладці Styles: змінні кольорів і стилі `Heading 1`, `Body Regular`, `Primary Button`, `Standard Input`, на які посилаються всі елементи. У вкладці Data я описав тип `Task` із полями `Title`, `Description`, `Priority_Num`, `IsCompleted` і додав тестові записи. Інтерфейс побудовано з контейнерів `Group` і `Repeating Group` з типами компонування Column і Row (аналог Flexbox). Бізнес-логіку реалізовано робочими процесами: створення запису з умовою «Only when», видалення та скидання полів. Порожній стан і валідацію (неактивна кнопка при порожньому полі) налаштовано через Conditional, без жодного скрипта. Окремо важливо було налаштувати Privacy rules і публічність застосунку, щоб Preview працював без входу. Порівняно з ручною розробкою платформа дала швидкість, але обмежила гнучкість і прив'язала проєкт до вендора.
