// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const router = express.Router();

// Registration endpoint
router.post('/register', async (req, res) => {
    const { fullName, email, password, role } = req.body;
    if(!fullName || !email || !password || !role)
        return res.status(400).json({ error: "All fields required." });
    try {
        const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if(rows.length > 0)
            return res.status(409).json({ error: "Email already registered." });
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.query(
            "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
            [fullName, email, hashedPassword, role]
        );
        // Add user to role-specific table
        if(role === 'student') await db.query("INSERT INTO students (student_id) VALUES(?)", [result.insertId]);
        if(role === 'teacher') await db.query("INSERT INTO teachers (teacher_id) VALUES(?)", [result.insertId]);
        if(role === 'admin') await db.query("INSERT INTO admins (admin_id) VALUES(?)", [result.insertId]);
        res.json({ message: "Registration successful!" });
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Login endpoint
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password)
        return res.status(400).json({ error: "All fields required." });
    try {
        const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if(rows.length === 0)
            return res.status(401).json({ error: "Invalid email or password." });
        const user = rows[0];
        if(!await bcrypt.compare(password, user.password_hash))
            return res.status(401).json({ error: "Invalid email or password." });
        // Return user info and role (secure with sessions/JWT for production)
        res.json({
            message: "Login successful",
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
