const { mmToPt } = require('../utils/unitConverter');

module.exports = function applyStyles(doc, style) {
//  console.log("Applying styles1111111111:", style);
  if (!style) return;

  if (style['font-size']) doc.fontSize(parseInt(style['font-size']));

  if (style['font-family']?.includes('Times')) {
    doc.font('Times-Roman');
  }

  if (style['font-weight'] === 'bold') {
    doc.font('Times-Bold');
  }

  doc.indent = style['text-indent']
    ? mmToPt(style['text-indent'])
    : 0;

  doc.align = style['text-align'] || 'left';
  console.log("Applied styles to doc:", doc.align, doc.indent);
};
