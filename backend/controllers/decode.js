const jimp = require('jimp');
const fs = require('fs');
const path = require('path');
const forge = require('node-forge');

const decodeImage = require('../utils/decodeImage');

const keyDir = path.join(__dirname, '..', 'assets', 'keys');

exports.decode = async (req, res) => {
  const privateKeyFromPem = fs.readFileSync(`${keyDir}/private.pem`, 'utf-8');
  const privateKey = forge.pki.privateKeyFromPem(privateKeyFromPem);

  //read message
  const encryptedMessage = fs.readFileSync(
    `${keyDir}/encryptedMessage.txt`,
    'utf-8'
  );

  //path to keys and Encrypted Message
  const pubPath = path.join(__dirname, '..', 'assets', 'keys', 'public.pem');
  const privPath = path.join(__dirname, '..', 'assets', 'keys', 'private.pem');
  const messagePath = path.join(
    __dirname,
    '..',
    'assets',
    'keys',
    'encryptedMessage.txt'
  );

  //Delete keypairs and encrypted Message after 10 minutes of decoding
  setTimeout(() => {
    try {
      fs.unlinkSync(pubPath);
      fs.unlinkSync(privPath);
      fs.unlinkSync(messagePath);
      console.log('Deleted keypairs successfully');
    } catch (error) {
      console.log('Unable to delete Keys');
    }
  }, 1000 * 60);

  //decode image from uploaded file
  const imageFile = req.file;
  if (!imageFile) {
    return res.status(400).json({ error: 'Encrypted image is required.' });
  }
  const image = await jimp.read(imageFile.path);

  const decryptedMessage = await decodeImage(
    image,
    encryptedMessage.length,
    privateKey,
    encryptedMessage
  );

  res.json({
    message: decryptedMessage,
  });
};
