import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './config/firebase.js';

// Load environment configuration variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Configurations
app.use(cors());
app.use(express.json()); // Parses incoming JSON payloads automatically

// Simple Root Health Check Route
app.get('/', (req, res) => {
  res.send('✊ Stand Up Hub Backend API is running smoothly.');
});

// Start Server Event Listener
app.listen(PORT, () => {
  console.log(`🚀 Server successfully booting up on http://localhost:${PORT}`);
});