const { loadImage } = require('../utils/imageUtils');

module.exports = function renderHeader(node, doc) {
  const img = node.children?.find(n => n.name === 'img');
  if (!img) return;

  const buffer = loadImage(img.attribs.src);
  if (!buffer) return;

  doc.image(buffer, {
    height: 90,
    align: 'left'
  });

  doc.moveDown();
};
