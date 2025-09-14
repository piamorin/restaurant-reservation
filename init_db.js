// init_db.js
const sqlite3 = require('sqlite3').verbose();

// Open database (or create if it doesn't exist)
const db = new sqlite3.Database('./reservations.db');

db.serialize(() => {
  // Create the reservations table if it doesn't exist
  db.run(`
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      party_size INTEGER NOT NULL,
      status TEXT DEFAULT 'Pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

db.close(() => {
  console.log("Database initialized ✅");
});
