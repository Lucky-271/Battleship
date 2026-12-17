'use strict';
const form = document.querySelector('#join-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#status').textContent = 'Проверка пройдена. Данные никуда не отправлены.';
});
