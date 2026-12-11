const dialog = document.querySelector('#change-dialog');
const form = document.querySelector('#change-form');
const changeButton = document.querySelector('#open-change');
const closeButton = document.querySelector('#close-change');
const result = document.querySelector('#request-result');
const status = document.querySelector('#next-status');

changeButton.addEventListener('click', () => dialog.showModal());
closeButton.addEventListener('click', () => dialog.close());

form.addEventListener('submit', event => {
  event.preventDefault();
  const requestedDate = new FormData(form).get('date');
  result.textContent = 'Запрошен перенос на ' + requestedDate + '. Дата обновится после подтверждения менеджером.';
  result.hidden = false;
  status.textContent = 'Ждём подтверждения';
  status.classList.add('is-pending');
  changeButton.textContent = 'Изменить запрос';
  dialog.close();
});
