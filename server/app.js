// server/app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);

// Serve static files from frontend
app.use(express.static('../')); // Adjust this path if needed

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server running on port', PORT);
});
