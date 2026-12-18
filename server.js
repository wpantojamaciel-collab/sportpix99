require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

let cacheLive = { data: null, updatedAt: 0 };

app.get('/api/live', async (req, res) => {
  const now = Date.now();
  const API_KEY = process.env.API_FOOTBALL_KEY;

  if (!API_KEY) {
    return res.json({ status: 'mock', matches: [] });
  }

  if (cacheLive.data && now - cacheLive.updatedAt < 30000) {
    return res.json(cacheLive.data);
  }

  try {
    const response = await fetch('https://v3.football.api-sports.io/fixtures?live=all', {
      headers: { 'x-apisports-key': API_KEY }
    });
    const json = await response.json();

    const payload = { status: 'live', matches: json.response || [] };
    cacheLive = { data: payload, updatedAt: now };

    res.json(payload);
  } catch (err) {
    console.error('Erro ao buscar jogos ao vivo:', err);
    res.status(500).json({ error: 'Falha ao consultar API esportiva' });
  }
});

app.listen(PORT, () => {
  console.log(`Sportpix99 rodando em http://localhost:${PORT}`);
});
