require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

const app = express();

// Establish DB connection
connectDB();

// Global Protection Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*', 
  optionsSuccessStatus: 200
}));
app.use(express.json());

// API Health Check Endpoint (useful for monitoring and frontend cold-start checks)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date()
  });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error Stack:', err.stack);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error'
    }
  });
});

// App Initiation
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});