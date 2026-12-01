/* ПР 1 — перемикання станів картки (paused / playing). Без inline-стилів: тільки data-атрибути. */
(function () {
  'use strict';
  var card = document.querySelector('.track');
  var btn = card.querySelector('[data-action="toggle"]');
  var range = card.querySelector('.track__range');
  var now = card.querySelector('.track__now');
  var timer = null;

  function fmt(sec) { return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
  function render() {
    now.textContent = fmt(Number(range.value));
    now.setAttribute('datetime', 'PT' + Math.floor(range.value / 60) + 'M' + (range.value % 60) + 'S');
    range.setAttribute('aria-valuetext', fmt(Number(range.value)) + ' з 3:34');
  }
  function setState(playing) {
    card.dataset.state = playing ? 'playing' : 'paused';
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Пауза' : 'Відтворити');
    window.clearInterval(timer);
    if (playing) {
      timer = window.setInterval(function () {
        if (Number(range.value) >= Number(range.max)) { range.value = 0; setState(false); return; }
        range.value = Number(range.value) + 1; render();
      }, 1000);
    }
  }
  btn.addEventListener('click', function () { setState(card.dataset.state !== 'playing'); });
  range.addEventListener('input', render);
  render();
})();
