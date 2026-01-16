const getText = require('../utils/textUtils');

module.exports = function renderFooter(node, doc) {
  doc.moveDown(2);
  doc.text(getText(node));
};
