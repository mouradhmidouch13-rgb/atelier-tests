const express = require('express');
const path = require('path');
const app = express();
app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/users/:id', (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ erreur: 'id invalide' });
  res.json({ id: Number(req.params.id) });
});

module.exports = app;
