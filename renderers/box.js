// tabla 1x1
module.exports = function renderBox(doc, node, { x, y, width }, styles) {
  const padding = 6;
  const border = styles.border || 1;
  const text = node.text.trim();

  const h = doc.heightOfString(text, {
    width: width - padding * 2
  }) + padding * 2;

  doc
    .lineWidth(border)
    .rect(x, y, width, h)
    .stroke();

  doc
    .font(styles['font-weight'] === 'bold' ? 'Times-Bold' : 'Times-Roman')
    .text(text, x + padding, y + padding, {
      width: width - padding * 2,
      align: styles['text-align'] || 'center'
    });

  return y + h + 6;
};
