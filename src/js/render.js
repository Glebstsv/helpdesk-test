import { api } from '../api';

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleString('ru-RU', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit'
  });
}

export function renderTicketList(container, tickets) {
  container.innerHTML = '';
  const frag = document.createDocumentFragment();

  tickets.forEach((t) => {
    const item = document.createElement('article');
    item.className = 'ticket';
    item.dataset.id = t.id;

    const checkbox = document.createElement('div');
    checkbox.className = `checkbox${t.status ? ' done' : ''}`;
    checkbox.title = 'Отметить как выполнено';

    const body = document.createElement('div');
    body.className = 'body';

    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = t.name;

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = `Создан: ${formatDate(t.created)}`;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn icon';
    editBtn.title = 'Редактировать';
    editBtn.textContent = '✎';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn icon';
    deleteBtn.title = 'Удалить';
    deleteBtn.textContent = '×';

    body.append(title, meta);
    actions.append(editBtn, deleteBtn);
    item.append(checkbox, body, actions);

    // Открыть описание
    body.addEventListener('click', async () => {
      const existing = item.querySelector('.description');
      if (existing) {
        existing.remove();
        return;
      }
      const full = await api.ticketById(t.id);
      const descr = document.createElement('div');
      descr.className = 'description';
      descr.textContent = full.description || 'Нет описания';
      body.append(descr);
    });

    // Чекбокс done
    checkbox.addEventListener('click', async (e) => {
      e.stopPropagation();
      const next = !t.status;
      await api.updateById(t.id, { status: next, name: t.name, description: t.description ?? '' });
      t.status = next;
      checkbox.classList.toggle('done', next);
    });

    // Редактирование
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      container.dispatchEvent(new CustomEvent('ticket:edit', { detail: t }));
    });

    // Удаление
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      container.dispatchEvent(new CustomEvent('ticket:delete', { detail: t }));
    });

    frag.append(item);
  });

  container.append(frag);
}
