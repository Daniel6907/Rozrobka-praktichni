/*
 * ПР 5 — SPA на чистому JavaScript (без бібліотек).
 *
 * Архітектура: Підхід А — хеш-маршрутизація на базі BOM.
 *   <a href="#catalog"> змінює лише фрагмент URL → браузер НЕ робить HTTP-запит
 *   і НЕ перезавантажує документ → спрацьовує window 'hashchange' → router.render()
 *   показує одну <section> і ховає інші через клас .is-hidden.
 *
 * Той самий файл підключено й у MPA-демо (mpa/*.html) з data-mode="mpa": там роутер
 * вимкнено, і кожне посилання — це справжній перехід на новий HTML-документ.
 * Саме тому у MPA таймер і плеєр скидаються, а в SPA — ні.
 *
 * Правила: лише addEventListener (жодних onclick у HTML), без document.body.innerHTML = ...
 */
(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return (root || document).querySelectorAll(selector); };

  var mode = document.body.dataset.mode;            // 'spa' | 'mpa'
  var assets = document.body.dataset.assets || 'assets/';

  /* ================================================================
     1. State Monitor: таймер сесії (window.setInterval)
        Значення рахується від моменту старту скрипта, тому перехід між
        розділами SPA його не скидає. У MPA нова сторінка = новий скрипт = 00:00.
     ================================================================ */
  var timerEl = $('[data-session-timer]');
  var startedAt = Date.now();

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function tick() {
    var seconds = Math.floor((Date.now() - startedAt) / 1000);
    timerEl.textContent = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
  }

  tick();
  window.setInterval(tick, 1000);

  /* ================================================================
     2. State Monitor: аудіоплеєр у статичній шапці
     ================================================================ */
  var titles = { 1: 'Світанок над Прутом', 2: 'Смарагдові хвилі', 3: 'Нічний автобус', 4: 'Туман у горах', 5: 'Повернення' };
  var audio = $('[data-main-audio]');
  var nowPlaying = $('[data-now-playing]');
  var rows = $$('tbody tr[data-track]');
  var currentTrack = 1;

  function markRows() {
    rows.forEach(function (row) {
      row.classList.toggle('is-playing', Number(row.dataset.track) === currentTrack && !audio.paused);
    });
  }

  function playTrack(n) {
    if (n === currentTrack && audio.currentSrc) {
      if (audio.paused) { audio.play(); } else { audio.pause(); }
      return;
    }
    currentTrack = n;
    var id = ('0' + n).slice(-2);
    while (audio.firstChild) { audio.removeChild(audio.firstChild); }
    [['ogg', 'audio/ogg'], ['mp3', 'audio/mpeg']].forEach(function (pair) {
      var source = document.createElement('source');
      source.src = assets + 'track-' + id + '.' + pair[0];
      source.type = pair[1];
      audio.appendChild(source);
    });
    nowPlaying.textContent = titles[n];
    audio.load();
    var promise = audio.play();
    if (promise && promise.catch) { promise.catch(function () { /* автозапуск заблоковано */ }); }
  }

  $$('.track-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { playTrack(Number(btn.dataset.track)); });
  });
  audio.addEventListener('play', markRows);
  audio.addEventListener('pause', markRows);

  /* ================================================================
     3. Форма зворотного зв'язку (submit + preventDefault)
     ================================================================ */
  var form = $('#feedback-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // без цього форма відправилась би і сторінка перезавантажилась
      var name = $('#f-name').value.trim();
      $('#form-status').textContent = 'Дякуємо, ' + name + '! Повідомлення прийнято (демо, дані нікуди не надсилаються).';
      form.reset();
    });
  }

  /* ================================================================
     4. Клієнтська маршрутизація (лише для режиму SPA)
     ================================================================ */
  if (mode !== 'spa') { return; }

  var routes = {
    catalog: 'Каталог',
    details: 'Про проєкт',
    feedback: 'Зворотний зв’язок'
  };
  var DEFAULT_ROUTE = 'catalog';
  var views = $$('.view');
  var links = $$('.nav a');

  function routeFromHash() {
    return window.location.hash.slice(1);   // '#details' → 'details'
  }

  function render(routeId, moveFocus) {
    views.forEach(function (view) {
      view.classList.toggle('is-hidden', view.id !== routeId);   // показуємо лише активний розділ
    });
    links.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + routeId;
      link.classList.toggle('is-active', active);
      if (active) { link.setAttribute('aria-current', 'page'); } else { link.removeAttribute('aria-current'); }
    });
    document.title = routes[routeId] + ' — Nova Tide (SPA)';
    if (moveFocus) {
      window.scrollTo(0, 0);
      $('#' + routeId + ' h2').focus();   // фокус на заголовок нового розділу — для скрінрідерів і клавіатури
    }
  }

  /* hashchange: єдина точка входу навігації. Спрацьовує і на клік по <a href="#...">,
     і на кнопки «Назад/Вперед», і на ручну зміну адреси. */
  window.addEventListener('hashchange', function () {
    var id = routeFromHash();
    if (!routes[id]) { return; }   // чужий якір (наприклад, #main зі skip-link) — не чіпаємо активний розділ
    render(id, true);
  });

  /* Початковий розділ: глибоке посилання (index.html#feedback) або розділ за замовчуванням */
  var initial = routeFromHash();
  render(routes[initial] ? initial : DEFAULT_ROUTE, false);
})();
