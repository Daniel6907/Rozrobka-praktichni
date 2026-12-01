/*
 * logic.js — чиста бізнес-логіка (ПР 7).
 * Жодного звернення до document / window.localStorage всередині функцій:
 * вони лише приймають аргументи й повертають результат, тому їх легко перевіряти в tests.js.
 */
(function (global) {
  'use strict';

  var MAX_COMMENT_LENGTH = 500;
  var STATES = ['loading', 'content', 'empty', 'error'];

  /* Перевірка тексту коментаря. Повертає { valid, error, value }, де value — обрізаний текст. */
  function validateInput(value) {
    if (typeof value !== 'string') {
      return { valid: false, error: 'Введіть текст коментаря', value: '' };
    }
    var text = value.trim();
    if (text === '') {
      return { valid: false, error: 'Коментар не може бути порожнім', value: '' };
    }
    if (text.length > MAX_COMMENT_LENGTH) {
      return { valid: false, error: 'Не більше ' + MAX_COMMENT_LENGTH + ' символів', value: text };
    }
    return { valid: true, error: '', value: text };
  }

  /* Фільтрація треків за назвою без урахування регістру. Вихідний масив не змінюється. */
  function filterTracks(tracks, query) {
    var q = String(query === undefined || query === null ? '' : query).trim().toLowerCase();
    return tracks.filter(function (track) {
      return q === '' || track.title.toLowerCase().indexOf(q) !== -1;
    });
  }

  /* Чи є назва допустимим станом екрана. */
  function isValidState(state) {
    return STATES.indexOf(state) !== -1;
  }

  global.NovaLogic = {
    MAX_COMMENT_LENGTH: MAX_COMMENT_LENGTH,
    validateInput: validateInput,
    filterTracks: filterTracks,
    isValidState: isValidState
  };
})(window);
