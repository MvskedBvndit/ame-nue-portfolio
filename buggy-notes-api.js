// BUGGY NOTES API - find and fix all the bugs 🐛
// Setup: npm init -y && npm install express && node buggy-notes-api.js
//
// What it SHOULD do:
// GET    /notes       -> all notes
// GET    /notes/:id   -> one note, or 404 { error: 'Not found' }
// POST   /notes       -> create (title + body required, else 400), returns 201
// PUT    /notes/:id   -> update a note, or 404 if it doesn't exist
// DELETE /notes/:id   -> delete the note, returns 204, others stay untouched

const express = require('express');
const app = express();

let notes = [
  { id: 1, title: 'First note', body: 'hello' },
  { id: 2, title: 'Second note', body: 'world' },
];
let nextId = 3;

app.get('/notes', (req, res) => {
  res.json(notes);
});

app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) res.status(404).json({ error: 'Not found' });
  res.json(note);
});

app.post('/notes', (req, res) => {
  const { title, body } = req.body;
  const note = { id: nextId, title, body };
  notes.push(note);
  res.json(note);
});

app.put('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id == req.params.id);
  note.title = req.body.title;
  note.body = req.body.body;
  res.json(note);
});

app.delete('/notes/:id', (req, res) => {
  notes = notes.filter(n => n.id === parseInt(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on port 300'));
