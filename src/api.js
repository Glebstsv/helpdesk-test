const BASE =
  process.env.NODE_ENV === 'development'
    ? '/api'
    : 'https://your-backend.example.com'; 

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const message = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${message}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return null;
}

export const api = {
  allTickets: () =>
    request(`${BASE}?method=allTickets`, { method: 'GET' }),

  ticketById: (id) =>
    request(`${BASE}?method=ticketById&id=${encodeURIComponent(id)}`, {
      method: 'GET',
    }),

  createTicket: (data) =>
    request(`${BASE}?method=createTicket`, {
      method: 'POST',
      body: JSON.stringify({ ...data, id: null }),
    }),

  updateById: (id, data) =>
    request(`${BASE}?method=updateById&id=${encodeURIComponent(id)}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  deleteById: (id) =>
    request(`${BASE}?method=deleteById&id=${encodeURIComponent(id)}`, {
      method: 'GET',
    }),
};
