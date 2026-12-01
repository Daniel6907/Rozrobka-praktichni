/*
 * ПР 6 — Screen States + перемикач теми на чистому JavaScript (без бібліотек).
 *
 * Правила: лише classList та атрибути (жодного element.style), лише addEventListener,
 * без вставки HTML-рядків (картки створюються клонуванням <template> і textContent).
 *
 * Екран «Медіатека» завжди в одному з чотирьох станів:
 *   loading → скелетон,  content → список карток,  empty → заглушка з CTA,  error → помилка + «Повторити».
 */
(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return (root || document).querySelectorAll(selector); };

  /* ================================================================
     1. Дані (імітація відповіді сервера)
     ================================================================ */
  var ALL_TRACKS = [
    { id: 1, title: 'Світанок над Прутом', genre: 'Ambient', duration: '03:12', iso: 'PT3M12S' },
    { id: 2, title: 'Смарагдові хвилі', genre: 'Ambient', duration: '04:05', iso: 'PT4M5S' },
    { id: 3, title: 'Нічний автобус', genre: 'Electronic', duration: '02:48', iso: 'PT2M48S' },
    { id: 4, title: 'Туман у горах', genre: 'Downtempo', duration: '05:21', iso: 'PT5M21S' },
    { id: 5, title: 'Повернення', genre: 'Cinematic', duration: '03:36', iso: 'PT3M36S' },
    { id: 6, title: 'Місто спить', genre: 'Electronic', duration: '04:14', iso: 'PT4M14S' }
  ];
  var LOAD_DELAY = 1800;   // 1.5–2 с за умовою завдання

  var items = ALL_TRACKS.slice();   // поточний «серверний» список (з нього можна видаляти)
  var query = '';
  var current = 'loading';
  var timerId = null;

  /* ================================================================
     2. Елементи
     ================================================================ */
  var stateBlocks = $$('[data-state]');
  var switchButtons = $$('[data-set-state]');
  var list = $('[data-list]');
  var template = $('#card-tpl');
  var counter = $('[data-counter]');
  var statusLine = $('[data-status]');
  var emptyTitle = $('[data-empty-title]');
  var emptyText = $('[data-empty-text]');
  var filterInput = $('#filter');

  var STATUS_TEXT = {
    loading: 'Завантаження списку…',
    content: 'Список завантажено',
    empty: 'Список порожній',
    error: 'Помилка завантаження'
  };

  /* ================================================================
     3. renderState: ЄДИНА функція, що змінює видимий стан екрана
     ================================================================ */
  function renderState(stateName) {
    if (!window.NovaLogic.isValidState(stateName)) { return; }   // захист від невідомої назви стану
    current = stateName;
    stateBlocks.forEach(function (block) {
      block.classList.toggle('is-hidden', block.dataset.state !== stateName);   // лише клас, без style
    });
    switchButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.setState === stateName));
    });
    statusLine.textContent = STATUS_TEXT[stateName];
  }

  /* ================================================================
     4. Допоміжне: фільтрація, малювання списку, тексти empty
     ================================================================ */
  function visibleItems() {
    return window.NovaLogic.filterTracks(items, query);   // чиста функція з logic.js
  }

  function renderList(tracks) {
    while (list.firstChild) { list.removeChild(list.firstChild); }
    tracks.forEach(function (track) {
      var card = template.content.firstElementChild.cloneNode(true);
      card.dataset.id = String(track.id);
      $('[data-title]', card).textContent = track.title;      // textContent: розмітка не виконується (XSS)
      $('[data-genre]', card).textContent = track.genre;
      var time = $('[data-duration]', card);
      time.textContent = track.duration;
      time.setAttribute('datetime', track.iso);
      $('[data-action="delete"]', card).setAttribute('aria-label', 'Видалити «' + track.title + '»');
      list.appendChild(card);
    });
    counter.textContent = items.length === 0 ? 'Елементів немає' : 'Показано ' + tracks.length + ' з ' + items.length;
  }

  function setEmptyMessage(kind) {
    if (kind === 'filter') {
      emptyTitle.textContent = 'Нічого не знайдено';
      emptyText.textContent = 'За запитом «' + query.trim() + '» треків немає. Змініть запит або скиньте фільтр.';
    } else if (kind === 'deleted') {
      emptyTitle.textContent = 'Медіатеку очищено';
      emptyText.textContent = 'Ви видалили всі треки. Відновіть початковий список однією дією.';
    } else {
      emptyTitle.textContent = 'Тут поки порожньо';
      emptyText.textContent = 'У медіатеці ще немає жодного треку. Додайте перший або відновіть демонстраційний список.';
    }
  }

  /* applyView: обирає content або empty залежно від даних (природний перехід у empty) */
  function applyView() {
    var tracks = visibleItems();
    renderList(tracks);
    if (tracks.length === 0) {
      setEmptyMessage(items.length === 0 ? 'deleted' : 'filter');
      renderState('empty');
    } else {
      renderState('content');
    }
  }

  function focusActiveHeading() {
    var target = $('[data-state]:not(.is-hidden) [data-focus-target]');
    if (target) { target.focus(); }
  }

  /* ================================================================
     5. Асинхронність: імітація запиту через window.setTimeout
     ================================================================ */
  function load() {
    window.clearTimeout(timerId);
    renderState('loading');
    timerId = window.setTimeout(function () {
      items = ALL_TRACKS.slice();   // «сервер» віддав актуальний повний список
      applyView();
      if (document.activeElement === document.body) { focusActiveHeading(); }   // кнопка зникла, фокус не губимо
    }, LOAD_DELAY);
  }

  function showError() {
    window.clearTimeout(timerId);
    renderState('error');
  }

  function restore() {
    window.clearTimeout(timerId);
    items = ALL_TRACKS.slice();
    query = '';
    filterInput.value = '';
    applyView();
    focusActiveHeading();
  }

  /* ================================================================
     6. Події
     ================================================================ */
  document.addEventListener('click', function (event) {
    var switcher = event.target.closest('[data-set-state]');
    if (switcher) {
      var name = switcher.dataset.setState;
      if (name === 'content') { restore(); }
      else if (name === 'loading') { window.clearTimeout(timerId); renderState('loading'); }
      else if (name === 'empty') { window.clearTimeout(timerId); setEmptyMessage('first'); renderState('empty'); }
      else if (name === 'error') { showError(); }
      return;
    }

    var actionEl = event.target.closest('[data-action]');
    if (!actionEl) { return; }
    var action = actionEl.dataset.action;

    if (action === 'refresh' || action === 'retry') { load(); }
    else if (action === 'restore') { restore(); }
    else if (action === 'delete') {
      var card = actionEl.closest('li');
      var index = Array.prototype.indexOf.call(list.children, card);
      items = items.filter(function (track) { return String(track.id) !== card.dataset.id; });
      applyView();
      var buttons = $$('[data-action="delete"]', list);
      if (buttons.length > 0) { buttons[Math.min(index, buttons.length - 1)].focus(); }
      else { focusActiveHeading(); }
    }
  });

  filterInput.addEventListener('input', function () {
    query = filterInput.value;
    if (current === 'content' || current === 'empty') { applyView(); }   // під час loading/error запит застосується пізніше
  });

  /* ================================================================
     6а. Коментарі: валідація через чисту validateInput, вивід лише через textContent
     ================================================================ */
  var commentForm = $('#comment-form');
  var commentInput = $('#comment-text');
  var commentError = $('#comment-error');
  var commentList = $('[data-comments]');
  var commentTemplate = $('#comment-tpl');
  var commentsEmpty = $('[data-comments-empty]');

  commentForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var result = window.NovaLogic.validateInput(commentInput.value);
    if (!result.valid) {
      commentError.textContent = result.error;
      commentInput.setAttribute('aria-invalid', 'true');
      commentInput.focus();
      return;
    }
    commentError.textContent = '';
    commentInput.removeAttribute('aria-invalid');
    var item = commentTemplate.content.firstElementChild.cloneNode(true);
    $('[data-text]', item).textContent = result.value;   // textContent: HTML не виконується (захист від XSS)
    commentList.insertBefore(item, commentList.firstChild);
    commentsEmpty.classList.add('is-hidden');
    commentInput.value = '';
  });

  commentInput.addEventListener('input', function () {
    commentError.textContent = '';
    commentInput.removeAttribute('aria-invalid');
  });

  /* ================================================================
     7. Тема: перемикається лише атрибут data-theme на <html>
     ================================================================ */
  var root = document.documentElement;
  var themeButtons = $$('[data-theme-toggle]');

  function syncThemeButtons() {
    themeButtons.forEach(function (btn) { btn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark')); });
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { window.localStorage.setItem('nt-theme', next); } catch (e) { /* сховище недоступне */ }
      syncThemeButtons();
    });
  });
  syncThemeButtons();

  /* ================================================================
     8. Мінімальна маршрутизація екранів (hashchange, як у ПР 5)
     ================================================================ */
  var routes = { library: 'Медіатека', uikit: 'UI-Kit' };
  var views = $$('.view');
  var links = $$('.nav a');

  function routeFromHash() { return window.location.hash.slice(1); }

  function renderRoute(id, moveFocus) {
    views.forEach(function (view) { view.classList.toggle('is-hidden', view.id !== id); });
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) { link.setAttribute('aria-current', 'page'); }
      else { link.removeAttribute('aria-current'); }
    });
    document.title = routes[id] + ' — Nova Tide';
    if (moveFocus) {
      window.scrollTo(0, 0);
      $('#' + id + ' h2').focus();
    }
  }

  window.addEventListener('hashchange', function () {
    var id = routeFromHash();
    if (routes[id]) { renderRoute(id, true); }   // чужі якорі (skip-link) ігноруємо
  });

  var initial = routeFromHash();
  renderRoute(routes[initial] ? initial : 'library', false);

  /* ================================================================
     9. Старт: перше завантаження даних
     ================================================================ */
  load();
})();
