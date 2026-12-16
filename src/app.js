const path = require('path');
const express = require('express');
const { createStore } = require('./notices');

function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));
  app.get('/health', (req, res) => res.json({ status: 'ok', version: process.env.APP_VERSION || 'dev' }));
  app.get('/api/notices', (req, res) => res.json(store.list()));
  app.post('/api/notices', (req, res) => {
    try { res.status(201).json(store.add(req.body)); }
    catch (e) { res.status(400).json({ error: e.message }); }
  });
  app.delete('/api/notices/:id', (req, res) =>
    res.sendStatus(store.remove(Number(req.params.id)) ? 204 : 404));
  return app;
}
module.exports = { createApp };
