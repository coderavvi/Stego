const forge = require('node-forge');
const fs = require('fs');
const path = require('path');

// const userMessage = require("../models/message");
// const readImage = require("../utils/imageLoader");
const encodeImage = require('../utils/encodeImage');
const encryption = require('../utils/encryptMessage');
const crypto = require('node:crypto');

// const message = userMessage;
const keyDir = path.join(__dirname, '..', 'assets', 'keys');

const rsa = forge.pki.rsa;

// const messageId = crypto.randomBytes(4).toString("hex");
// on the frontend, messageId will be used to filter keys by everyone

exports.encode = async (req, res) => {
  try {
    // Get uploaded image and message from frontend
    const imageFile = req.file;
    const message = req.body.message;
    if (!imageFile || !message) {
      return res.status(400).json({ error: 'Image and message are required.' });
    }

    // Generate encryption keys
    const keypairs = rsa.generateKeyPair({ bits: 2048 });
    const publicKeyToPem = forge.pki.publicKeyToPem(keypairs.publicKey);
    const privateKeyToPem = forge.pki.privateKeyToPem(keypairs.privateKey);

    // Save keys to disk
    fs.writeFileSync(`${keyDir}/public.pem`, publicKeyToPem);
    fs.writeFileSync(`${keyDir}/private.pem`, privateKeyToPem);

    // Encrypt message
    const encryptedMessage = await encryption.encryptMessage(
      message,
      keypairs.publicKey
    );
    fs.writeFileSync(`${keyDir}/encryptedMessage.txt`, encryptedMessage);

    // Debug: log encryptedMessage length and sample
    console.log('Encrypted message length:', encryptedMessage.length);
    console.log('Encrypted message sample:', encryptedMessage.slice(0, 64));
    // Validate binary string
    if (!/^[01]+$/.test(encryptedMessage)) {
      console.warn('Encrypted message is not a binary string!');
    }

    // Load uploaded image
    const jimp = require('jimp');
    const imagePath = imageFile.path;
    const image = await jimp.read(imagePath);

    // Encode message into image and get the modified image object
    console.log('Encoding message into image...');
    const encodedImage = await encodeImage(image, encryptedMessage);
    console.log('Encoding complete. Attempting to save image...');

    // Save encoded image to encrypted folder (use absolute path)
    const encryptedImageFilename = `encoded_${Date.now()}.png`;
    const encryptedImagePath = path.join(
      __dirname,
      '..',
      'uploads',
      'encrypted',
      encryptedImageFilename
    );
    try {
      await encodedImage.writeAsync(encryptedImagePath);
      console.log('Encoded image saved to:', encryptedImagePath);
    } catch (err) {
      console.error('Error writing encoded image:', err);
      return res.status(500).json({ error: 'Failed to save encoded image.' });
    }

    res.json({
      encryptedImagePath: `uploads/encrypted/${encryptedImageFilename}`,
      publicKey: publicKeyToPem,
      privateKey: privateKeyToPem,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
