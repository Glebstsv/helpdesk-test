const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { nanoid } = require('nanoid');

const app = express();
const PORT = 7070;

app.use(cors());
app.use(bodyParser.json());

let tickets = [];

// список тикетов
app.get('/', (req, res) => {
  const { method, id } = req.query;

  if (method === 'allTickets') {
    const short = tickets.map(({ id, name, status, created }) => ({
      id, name, status, created
    }));
    return res.json(short);
  }

  if (method === 'ticketById') {
    const ticket = tickets.find(t => t.id === id);
    if (!ticket) return res.status(404).end();
    return res.json(ticket);
  }

  if (method === 'deleteById') {
    tickets = tickets.filter(t => t.id !== id);
    return res.status(204).end();
  }

  res.status(400).send('Unknown method');
});

// создание/обновление
app.post('/', (req, res) => {
  const { method, id } = req.query;
  const data = req.body;

  if (method === 'createTicket') {
    const ticket = {
      id: nanoid(),
      name: data.name,
      description: data.description,
      status: !!data.status,
      created: Date.now()
    };
    tickets.push(ticket);
    return res.json(ticket);
  }

  if (method === 'updateById') {
    const idx = tickets.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).end();
    tickets[idx] = { ...tickets[idx], ...data };
    return res.json(tickets[idx]);
  }

  res.status(400).send('Unknown method');
});

app.listen(PORT, () => {
  console.log(`HelpDesk API running at http://localhost:${PORT}`);
});
