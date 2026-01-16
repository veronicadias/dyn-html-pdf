const fs = require('fs');

exports.loadImage = function (src) {
//   console.log("Loading image from src:", src);
  if (!src) return null;

  if (src.startsWith('data:image')) {
    return Buffer.from(src.split(',')[1], 'base64');
  }

  if (fs.existsSync(src)) {
    return fs.readFileSync(src);
  }

  return null;
};
