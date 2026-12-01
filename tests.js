/*
 * tests.js — модульні перевірки на нативному console.assert() (без бібліотек).
 * Підключається ПІСЛЯ app.js з defer. Тести працюють лише з чистими функціями NovaLogic:
 * не читають і не змінюють DOM та localStorage, тож не мають побічних ефектів.
 * Якщо умова хибна, браузер виводить в Console «Assertion failed: <повідомлення>».
 */
function runUnitTests() {
  'use strict';

  var logic = window.NovaLogic;
  var total = 0;
  var failed = 0;

  function check(condition, message) {
    total += 1;
    if (!condition) { failed += 1; }
    console.assert(condition, message);
  }

  /* --- validateInput --- */
  var r = logic.validateInput('Чудовий альбом');
  check(r.valid === true && r.value === 'Чудовий альбом', 'validateInput: валідний текст має проходити');

  r = logic.validateInput('');
  check(r.valid === false && r.error !== '', 'validateInput: порожній рядок має відхилятися');

  r = logic.validateInput('     ');
  check(r.valid === false, 'validateInput: рядок лише з пробілів має відхилятися');

  r = logic.validateInput('  привіт  ');
  check(r.valid === true && r.value === 'привіт', 'validateInput: пробіли по краях обрізаються');

  check(logic.validateInput(null).valid === false, 'validateInput: null має відхилятися');
  check(logic.validateInput(undefined).valid === false, 'validateInput: undefined має відхилятися');
  check(logic.validateInput(42).valid === false, 'validateInput: число має відхилятися (некоректний тип)');

  check(logic.validateInput('a'.repeat(500)).valid === true, 'validateInput: рівно 500 символів — допустима межа');
  check(logic.validateInput('a'.repeat(501)).valid === false, 'validateInput: 501 символ має відхилятися');

  var html = '<h1>Test</h1>';
  check(logic.validateInput(html).value === html, 'validateInput: HTML не змінюється логікою (екранує його textContent при виводі)');

  /* --- filterTracks --- */
  var tracks = [{ title: 'Туман у горах' }, { title: 'Нічний автобус' }, { title: 'Повернення' }];
  check(logic.filterTracks(tracks, '').length === 3, 'filterTracks: порожній запит повертає всі треки');
  check(logic.filterTracks(tracks, '   ').length === 3, 'filterTracks: запит із пробілів повертає всі треки');
  check(logic.filterTracks(tracks, 'ТУМАН').length === 1, 'filterTracks: пошук не залежить від регістру');
  check(logic.filterTracks(tracks, 'zzz').length === 0, 'filterTracks: неіснуючий запит повертає порожній масив');
  check(logic.filterTracks(tracks, null).length === 3, 'filterTracks: null трактується як порожній запит');
  logic.filterTracks(tracks, 'туман');
  check(tracks.length === 3, 'filterTracks: вхідний масив не мутується');

  /* --- isValidState --- */
  check(logic.isValidState('loading') && logic.isValidState('content') && logic.isValidState('empty') && logic.isValidState('error'), 'isValidState: чотири базові стани допустимі');
  check(logic.isValidState('foo') === false, 'isValidState: невідома назва відхиляється');
  check(logic.isValidState('') === false && logic.isValidState(null) === false, 'isValidState: порожнє значення і null відхиляються');

  if (failed === 0) {
    console.log('runUnitTests: усі ' + total + ' перевірок пройдено');
  }
  return { total: total, failed: failed };
}

runUnitTests();
