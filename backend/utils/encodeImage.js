const jimp = require('jimp');

async function encodeImage(image, messageBits) {
  const pixel = image.bitmap.data;
  const width = image.bitmap.width;
  const height = image.bitmap.height;

  const maxImageSize = width * height * 3;

  if (messageBits.length > maxImageSize) {
    return new Error({ message: 'Message length too long.' });
  }

  let bitIndex = 0;

  image.scan(0, 0, width, height, (x, y, idx) => {
    if (bitIndex >= messageBits.length) {
      return;
    }

    //red channel
    pixel[idx + 0] =
      (pixel[idx + 0] & 0b11111110) | parseInt(messageBits[bitIndex++]);
    if (bitIndex >= messageBits.length) {
      return;
    }

    //green channel
    pixel[idx + 1] =
      (pixel[idx + 1] & 0b11111110) | parseInt(messageBits[bitIndex++]);
    if (bitIndex >= messageBits.length) {
      return;
    }

    //blue channel
    pixel[idx + 2] =
      (pixel[idx + 2] & 0b11111110) | parseInt(messageBits[bitIndex++]);
    if (bitIndex >= messageBits.length) {
      return;
    }
  });

  // No longer save to hardcoded path. Return image object for controller to save.
  return image;
}

module.exports = encodeImage;
