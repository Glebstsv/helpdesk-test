import './style.css';
import { api } from './api';
import { renderTicketList } from './js/render';
import { openFormModal, closeFormModal, openConfirmModal } from './js/modals';
import { showLoader, hideLoader } from './js/loader';

const ticketsEl = document.getElementById('tickets');
const addBtn = document.getElementById('add-ticket-btn');

async function loadTickets() {
  showLoader(ticketsEl);
  try {
    const list = await api.allTickets();
    hideLoader(ticketsEl);
    renderTicketList(ticketsEl, list);
  } catch (e) {
    console.error(e);
    hideLoader(ticketsEl);
    ticketsEl.textContent = 'Ошибка загрузки тикетов';
  }
}

addBtn.addEventListener('click', () => {
  openFormModal({
    title: 'Новый тикет',
    onSubmit: async ({ name, description }) => {
      if (!name || !description) return;
      await api.createTicket({ name, description, status: false });
      closeFormModal();
      await loadTickets();
    }
  });
});

ticketsEl.addEventListener('ticket:edit', (e) => {
  const t = e.detail;
  openFormModal({
    title: 'Редактирование тикета',
    initial: { name: t.name, description: t.description ?? '' },
    onSubmit: async ({ name, description }) => {
      await api.updateById(t.id, { name, description, status: t.status });
      closeFormModal();
      await loadTickets();
    }
  });
});

ticketsEl.addEventListener('ticket:delete', (e) => {
  const t = e.detail;
  openConfirmModal({
    onConfirm: async () => {
      await api.deleteById(t.id);
      await loadTickets();
    }
  });
});

loadTickets();
