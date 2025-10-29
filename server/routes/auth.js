// server/routes/auth.js
const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Password hash in production, here plain for clarity
// Login Route
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password], (err, results) => {
    if (err) return res.json({ success: false, message: err.message });
    if (!results.length) return res.json({ success: false, message: 'Invalid email or password' });
    const user = results[0];
    res.json({
      success: true,
      role: user.role,
      userId: user.id,
      name: user.name
    });
  });
});

// Register Route
router.post('/register', (req, res) => {
  const { email, password, name, role } = req.body;
  db.query('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)', [email, password, name, role], (err, results) => {
    if (err) return res.json({ success: false, message: err.message });
    res.json({ success: true, message: 'User registered successfully!' });
  });
});

module.exports = router;
