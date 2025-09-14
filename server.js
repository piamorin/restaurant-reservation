// server.js
require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = new sqlite3.Database('./reservations.db');

// Create a reservation
app.post('/api/reservations', (req, res) => {
  const { customer_name, phone_number, date, time, party_size } = req.body;
  const stmt = db.prepare(`
    INSERT INTO reservations (customer_name, phone_number, date, time, party_size)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(customer_name, phone_number, date, time, party_size, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, status: 'Pending' });
  });
});

// Get all reservations
app.get('/api/reservations', (req, res) => {
  db.all(`SELECT * FROM reservations ORDER BY created_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Approve or decline reservation
app.patch('/api/reservations/:id', (req, res) => {
  const { status } = req.body;
  db.run(`UPDATE reservations SET status = ? WHERE id = ?`, [status, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Admin login endpoint
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    return res.json({ success: true });
  } else {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
