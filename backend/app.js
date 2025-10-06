const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const stegoRoutes = require('./routes/routes');

const app = express();
const PORT = 3000;

// Create necessary upload directories
const directories = [
  path.join(__dirname, 'uploads/original'),
  path.join(__dirname, 'uploads/encrypted'),
];
directories.forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});
const cors = require('cors');
app.use(cors());

app.use(stegoRoutes);

// Multer error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File size too large. Maximum 10MB allowed',
      });
    }
    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        error: 'Too many files uploaded',
      });
    }
  }
  if (error.message === 'Only PNG, JPG, and JPEG images are allowed') {
    return res.status(400).json({
      success: false,
      error: error.message,
    });
  }
  res.status(500).json({ success: false, error: error.message });
});

app.listen(PORT, (error) => {
  if (!error) {
    console.log(`Server running on port ${PORT}`);
  } else {
    console.error(error.message);
  }
});
