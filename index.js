require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Custom logging middleware (bonus task)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Serve the static HTML page at GET /
app.use(express.static(path.join(__dirname, 'public')));

// POST /user - accepts name and email
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  res.send(`Hello, ${name}!`);
});

// GET /user/:id - returns user profile
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

