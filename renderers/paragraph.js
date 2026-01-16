const resolveStyles = require('../css/styleResolver');
const applyStyles = require('../css/styleApplier');
const getText = require('../utils/textUtils');

module.exports = function renderParagraph(node, doc, styles) {
  const style = resolveStyles(node, styles);
  applyStyles(doc, style);

  doc.text(getText(node), {
    align: doc._align,
    indent: doc._indent
  });

  doc.moveDown();
};
