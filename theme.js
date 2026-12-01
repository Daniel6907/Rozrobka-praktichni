/* Початкова тема виставляється до відмалювання сторінки (без блимання).
   Лише атрибут data-theme на <html>: усю решту робить tokens.css. */
(function () {
  'use strict';
  var theme = null;
  try { theme = window.localStorage.getItem('nt-theme'); } catch (e) { /* сховище недоступне */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
