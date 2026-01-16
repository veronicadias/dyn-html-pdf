const { loadImage } = require('../utils/imageUtils');

module.exports = function renderImage(node, doc) {
  const buffer = loadImage(node.attribs?.src);
  if (!buffer) return;

  doc.image(buffer, {
    width: 200
  });

  doc.moveDown();
};
