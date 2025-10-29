// backend/server.js
const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Auth routes
app.use('/api', authRoutes);

// You can add student/teacher/admin routes here in future

app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});
