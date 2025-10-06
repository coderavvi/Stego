const express = require('express');
const upload = require('../middleware/upload');

const keyPairController = require('../controllers/generateKeyPair');
const encodeController = require('../controllers/encode');
const decodeController = require('../controllers/decode');

const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('welcome to the steganography app.');
});

// router.get("/generate", keyPairController.generateKeys);

// Use Multer for image upload
router.post('/encode', upload.single('image'), encodeController.encode);

router.post('/decode', upload.single('image'), decodeController.decode);

// Serve encrypted images for download
router.get('/uploads/encrypted/:filename', (req, res) => {
  const filePath = path.join(
    __dirname,
    '..',
    'uploads',
    'encrypted',
    req.params.filename
  );
  res.sendFile(filePath);
});

module.exports = router;
