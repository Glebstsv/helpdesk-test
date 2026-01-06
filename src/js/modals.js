const overlay = () => document.getElementById('modal-overlay');
const formModal = () => document.getElementById('modal-form');
const formEl = () => document.getElementById('ticket-form');
const titleEl = () => document.getElementById('modal-title');
const confirmModal = () => document.getElementById('modal-confirm');
const confirmDeleteBtn = () => document.getElementById('confirm-delete');
const confirmCancelBtn = () => document.getElementById('confirm-cancel');
const modalCancelBtn = () => document.getElementById('modal-cancel');

export function openFormModal({ title, initial = { name: '', description: '' }, onSubmit }) {
  titleEl().textContent = title;
  const name = document.getElementById('ticket-name');
  const description = document.getElementById('ticket-description');
  name.value = initial.name || '';
  description.value = initial.description || '';

  const submitHandler = (e) => {
    e.preventDefault();
    onSubmit({
      name: name.value.trim(),
      description: description.value.trim()
    });
  };

  overlay().classList.remove('hidden');
  formModal().classList.remove('hidden');
  formEl().addEventListener('submit', submitHandler, { once: true });
  modalCancelBtn().addEventListener('click', closeFormModal, { once: true });
}

export function closeFormModal() {
  overlay().classList.add('hidden');
  formModal().classList.add('hidden');
}

export function openConfirmModal({ onConfirm }) {
  overlay().classList.remove('hidden');
  confirmModal().classList.remove('hidden');

  confirmDeleteBtn().addEventListener('click', () => {
    onConfirm();
    closeConfirmModal();
  }, { once: true });

  confirmCancelBtn().addEventListener('click', closeConfirmModal, { once: true });
}

export function closeConfirmModal() {
  overlay().classList.add('hidden');
  confirmModal().classList.add('hidden');
}
