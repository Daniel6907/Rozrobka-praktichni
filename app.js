/*
 * ПР 4 — інтерактивність сторінки альбому «Смарагдові хвилі».
 *
 * Підключення: <script src="app.js" defer></script> у <head>.
 * defer = скрипт завантажується паралельно з парсингом HTML, але виконується
 * ПІСЛЯ побудови всього DOM-дерева (перед DOMContentLoaded), тому всі елементи
 * вже існують і не потрібен обробник window.onload.
 *
 * Правила: вибірка лише через querySelector / querySelectorAll, події лише через
 * addEventListener, стан елементів лише через classList, жодного style.cssText.
 */
(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return (root || document).querySelectorAll(selector); };

  /* BOM: localStorage (у try/catch — у приватному режимі може кидати помилку) */
  var store = {
    get: function (key) { try { return window.localStorage.getItem(key); } catch (err) { return null; } },
    set: function (key, value) { try { window.localStorage.setItem(key, value); } catch (err) { /* ігноруємо */ } }
  };

  /* ================================================================
     1. Перемикач теми: classList.toggle на <html>
     ================================================================ */
  var root = document.documentElement;
  var themeBtn = $('#theme-toggle');

  function paintTheme(isLight) {
    themeBtn.setAttribute('aria-pressed', String(isLight));
  }

  paintTheme(store.get('theme') === 'light');
  root.classList.toggle('theme-light', store.get('theme') === 'light');

  themeBtn.addEventListener('click', function () {
    var isLight = root.classList.toggle('theme-light'); // toggle повертає новий стан
    paintTheme(isLight);
    store.set('theme', isLight ? 'light' : 'dark');
  });

  /* ================================================================
     2. Лічильник вподобань (SVG-лайк)
     ================================================================ */
  var likeBtn = $('#like-btn');
  var likeCount = $('.like__count');
  var LIKES_BASE = 24;
  var liked = store.get('liked') === '1';

  function paintLike() {
    likeBtn.setAttribute('aria-pressed', String(liked));
    likeCount.textContent = String(LIKES_BASE + (liked ? 1 : 0));
  }

  likeBtn.addEventListener('click', function () {
    liked = !liked;
    store.set('liked', liked ? '1' : '0');
    paintLike();
    likeBtn.classList.remove('is-bump');
    void likeBtn.offsetWidth; // перезапуск CSS-анімації
    likeBtn.classList.add('is-bump');
  });
  paintLike();

  /* ================================================================
     3. Аудіоплеєр + гаряча клавіша Space
     ================================================================ */
  var titles = { 1: 'Світанок над Прутом', 2: 'Смарагдові хвилі', 3: 'Нічний автобус', 4: 'Туман у горах', 5: 'Повернення' };
  var audio = $('#audio');
  var nowPlaying = $('#now-playing');
  var rows = $$('tbody tr[data-track]');
  var current = 0;

  function setSources(n) {
    var id = ('0' + n).slice(-2);
    while (audio.firstChild) { audio.removeChild(audio.firstChild); }
    [['ogg', 'audio/ogg'], ['mp3', 'audio/mpeg']].forEach(function (pair) {
      var source = document.createElement('source');
      source.src = 'assets/track-' + id + '.' + pair[0];
      source.type = pair[1];
      audio.appendChild(source);
    });
    audio.load();
  }

  function markRows() {
    rows.forEach(function (row) {
      var on = Number(row.dataset.track) === current;
      row.classList.toggle('is-playing', on && !audio.paused);
      row.classList.toggle('is-paused', on && audio.paused);
    });
  }

  function play(n) {
    if (n === current && audio.currentSrc) {
      if (audio.paused) { audio.play(); } else { audio.pause(); }
      return;
    }
    current = n;
    nowPlaying.textContent = titles[n];
    setSources(n);
    var promise = audio.play();
    if (promise && promise.catch) { promise.catch(function () { /* автозапуск заблоковано */ }); }
  }

  $$('.track-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { play(Number(btn.dataset.track)); });
  });
  $('#play-all').addEventListener('click', function () { play(1); });

  audio.addEventListener('play', markRows);
  audio.addEventListener('pause', markRows);
  audio.addEventListener('ended', function () {
    if (current < 5) { play(current + 1); } else { current = 0; markRows(); }
  });

  /* Подія клавіатури keydown: Space — пауза / відтворення.
     Не перехоплюємо, коли фокус у полі вводу, на кнопці, посиланні чи самому <audio>
     (там Space має власну поведінку), а також коли відкрите модальне вікно. */
  var modal = $('#share-modal');

  document.addEventListener('keydown', function (event) {
    if (event.code !== 'Space' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) { return; }
    if (modal.classList.contains('is-open')) { return; }
    if (event.target.closest && event.target.closest('input, textarea, select, button, a, audio, [contenteditable="true"]')) { return; }
    event.preventDefault(); // інакше Space прокручує сторінку
    if (!current) { play(1); } else if (audio.paused) { audio.play(); } else { audio.pause(); }
  });

  /* ================================================================
     4. Модальне вікно «Поділитися» (+ BOM: location, navigator, clipboard)
     ================================================================ */
  var shareInput = $('#share-url');
  var shareStatus = $('#share-status');
  var shareNative = $('#share-native');
  var lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    var url = window.location.href;
    shareInput.value = url;
    $('#share-telegram').setAttribute('href', 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(document.title));
    $('#share-mail').setAttribute('href', 'mailto:?subject=' + encodeURIComponent(document.title) + '&body=' + encodeURIComponent(url));
    shareStatus.textContent = '';
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
    $('#share-close').focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    if (lastFocus) { lastFocus.focus(); }
  }

  if (navigator.share) { shareNative.removeAttribute('hidden'); }

  $$('[data-open-share]').forEach(function (btn) { btn.addEventListener('click', openModal); });
  $('#share-close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (event) {
    if (event.target === modal) { closeModal(); } // клік по затемненню
  });

  document.addEventListener('keydown', function (event) {
    if (!modal.classList.contains('is-open')) { return; }
    if (event.key === 'Escape') { closeModal(); return; }
    if (event.key === 'Tab') { // утримуємо фокус усередині модалки
      var items = $$('button, input, a[href]', modal);
      var visible = Array.prototype.filter.call(items, function (el) { return el.offsetParent !== null; });
      var first = visible[0];
      var last = visible[visible.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  $('#share-copy').addEventListener('click', function () {
    function fallback() {
      shareInput.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      shareStatus.textContent = ok ? 'Посилання скопійовано.' : 'Натисніть Ctrl+C, щоб скопіювати.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareInput.value).then(function () {
        shareStatus.textContent = 'Посилання скопійовано.';
      }, fallback);
    } else {
      fallback();
    }
  });

  shareNative.addEventListener('click', function () {
    navigator.share({ title: document.title, url: window.location.href }).catch(function () { /* користувач скасував */ });
  });

  /* ================================================================
     5. Форма відгуків: валідація, динамічні вузли, лічильник
     ================================================================ */
  var form = $('#review-form');
  var nameEl = $('#r-name');
  var ratingEl = $('#r-rating');
  var textEl = $('#r-text');
  var charCount = $('#r-count');
  var formStatus = $('#review-status');
  var list = $('.review-list');
  var totalEl = $('#review-count');
  var emptyEl = $('#reviews-empty');
  var template = $('#review-tpl');
  var MAX_TEXT = 300;

  /* Повертає текст помилки або '' (рядок — якщо поле валідне) */
  function errorFor(el) {
    var value = el.value.trim();
    if (el === nameEl) {
      if (!value) { return 'Вкажіть ім’я.'; }
      if (value.length < 2) { return 'Ім’я має містити щонайменше 2 символи.'; }
      if (!/^[A-Za-zА-Яа-яІіЇїЄєҐґ’' \-]+$/.test(value)) { return 'Використовуйте лише літери, пробіл і дефіс.'; }
    }
    if (el === ratingEl && !value) { return 'Оберіть оцінку.'; }
    if (el === textEl) {
      if (!value) { return 'Напишіть кілька слів про альбом.'; }
      if (value.length < 10) { return 'Відгук має містити щонайменше 10 символів (зараз ' + value.length + ').'; }
    }
    return '';
  }

  function validate(el) {
    var message = errorFor(el);
    var field = el.closest('.field');
    $('.field__error', field).textContent = message;
    field.classList.toggle('is-invalid', Boolean(message));
    el.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }

  function clearErrors() {
    $$('.field', form).forEach(function (field) {
      field.classList.remove('is-invalid');
      $('.field__error', field).textContent = '';
    });
    $$('[aria-invalid]', form).forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
  }

  [nameEl, ratingEl, textEl].forEach(function (el) {
    el.addEventListener('blur', function () { validate(el); });         // подія focus/blur
    el.addEventListener('input', function () {                          // подія введення
      if (el.closest('.field').classList.contains('is-invalid')) { validate(el); }
    });
  });

  textEl.addEventListener('input', function () {
    var length = textEl.value.length;
    charCount.textContent = length + ' / ' + MAX_TEXT;
    charCount.classList.toggle('is-near-limit', length > MAX_TEXT - 30);
  });

  /* Ctrl/Cmd + Enter у textarea надсилає форму (keydown) */
  textEl.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      if (form.requestSubmit) { form.requestSubmit(); } else { $('button[type="submit"]', form).click(); }
    }
  });

  function plural(n, one, few, many) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) { return one; }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) { return few; }
    return many;
  }

  function updateCount() {
    var n = $$('.review', list).length;
    totalEl.textContent = n + ' ' + plural(n, 'відгук', 'відгуки', 'відгуків');
    emptyEl.classList.toggle('is-visible', n === 0);
  }

  /* Динамічне створення вузла відгуку: клонуємо <template>, текст вставляємо через
     textContent (а не innerHTML), щоб введений користувачем HTML не виконувався (XSS). */
  function addReview(name, rating, text) {
    var fragment = template.content.cloneNode(true);
    var item = $('.review', fragment);
    var now = new Date();
    $('.review__name', item).textContent = name;
    $('.review__stars', item).textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    $('.review__rating-text', item).textContent = 'Оцінка: ' + rating + ' з 5';
    var time = $('.review__date', item);
    time.setAttribute('datetime', now.toISOString());
    time.textContent = now.toLocaleString('uk-UA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    $('.review__text', item).textContent = text;
    item.classList.add('is-new');
    list.prepend(item);
    updateCount();
    return item;
  }

  /* Подія форми submit + preventDefault: сторінка не перезавантажується */
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var firstInvalid = null;
    [nameEl, ratingEl, textEl].forEach(function (el) {
      if (!validate(el) && !firstInvalid) { firstInvalid = el; }
    });
    if (firstInvalid) {
      formStatus.textContent = 'Виправте помилки у формі.';
      formStatus.classList.add('is-error');
      firstInvalid.focus();
      return;
    }
    addReview(nameEl.value.trim(), Number(ratingEl.value), textEl.value.trim());
    form.reset();
    clearErrors();
    charCount.textContent = '0 / ' + MAX_TEXT;
    charCount.classList.remove('is-near-limit');
    formStatus.classList.remove('is-error');
    formStatus.textContent = 'Дякуємо! Відгук додано.';
    nameEl.focus();
  });

  /* Делегування подій: один обробник на список, працює й для щойно доданих відгуків */
  list.addEventListener('click', function (event) {
    var btn = event.target.closest('.review__delete');
    if (!btn) { return; }
    var item = btn.closest('.review');
    /* BOM: діалогове вікно confirm() */
    if (window.confirm('Видалити відгук від «' + $('.review__name', item).textContent + '»?')) {
      item.remove();
      updateCount();
      formStatus.classList.remove('is-error');
      formStatus.textContent = 'Відгук видалено.';
    }
  });

  updateCount();

  /* ================================================================
     6. BOM: подія scroll на window — кнопка «Нагору»
     ================================================================ */
  var toTop = $('#to-top');

  window.addEventListener('scroll', function () {
    toTop.classList.toggle('is-visible', window.scrollY > 400);
  }, { passive: true });

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
