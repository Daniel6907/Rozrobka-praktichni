/* ПР 2 — живий прев'ю та повідомлення про успіх. Валідацію виконує браузер (HTML5), не JS. */
(function () {
  'use strict';
  var form = document.getElementById('post-form');
  var title = document.getElementById('title');
  var category = document.getElementById('category');
  var priv = document.getElementById('private');
  var file = document.getElementById('file');
  var pTitle = document.getElementById('preview-title');
  var pMeta = document.getElementById('preview-meta');
  var pImg = document.getElementById('preview-img');
  var pSvg = document.getElementById('preview-svg');
  var status = document.getElementById('status');
  var url = null;
  var EMPTY = pImg.getAttribute('src');

  function renderText() {
    pTitle.textContent = title.value.trim() || 'Назва треку';
    pMeta.textContent = (category.value || 'Категорія') + ' · ' + (priv.checked ? 'Приватний' : 'Публічний');
  }
  function resetImage() {
    if (url) { URL.revokeObjectURL(url); url = null; }
    pImg.hidden = true; pImg.src = EMPTY; pSvg.removeAttribute('hidden');
  }
  title.addEventListener('input', renderText);
  category.addEventListener('change', renderText);
  priv.addEventListener('change', renderText);
  file.addEventListener('change', function () {
    resetImage();
    var f = file.files[0];
    if (f && f.type.indexOf('image/') === 0) { url = URL.createObjectURL(f); pImg.src = url; pImg.hidden = false; pSvg.setAttribute('hidden', ''); }
  });
  form.addEventListener('reset', function () { resetImage(); status.textContent = ''; window.setTimeout(renderText, 0); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();                       // сюди доходить лише валідна форма
    status.textContent = 'Готово: «' + title.value.trim() + '» додано (демо, без сервера).';
  });
  renderText();
})();
