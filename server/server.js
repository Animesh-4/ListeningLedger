// Load environment variables from .env file
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const mentionRoutes = require('./routes/mentions.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows requests from your React frontend
app.use(express.json()); // Allows parsing of JSON in request bodies
app.use('/api/mentions', mentionRoutes); // Mount mention routes

// --- Test Route ---
// (We'll build our real API routes for Sprint 1 next)
app.get('/', (req, res) => {
  res.send('"I am Listening" Ledger API running!');
});

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully.');
    // Start the server ONLY after the DB connection is successful
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });