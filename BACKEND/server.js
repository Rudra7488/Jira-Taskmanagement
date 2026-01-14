const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Import routes
const boardRoutes = require('./routes/boardRoutes');

// Routes
app.use('/api/boards', boardRoutes);

// Database connection
const connectDB = require('./config/db');

// Test route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is running!' });
});

// Import error handler
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Connect to database and start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

module.exports = app;