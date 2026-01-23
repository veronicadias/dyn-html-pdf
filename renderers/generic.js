const resolveStyles = require('../css/styleResolver');
const applyStyles = require('../css/styleApplier');
const getText = require('../utils/textUtils');

module.exports = function renderGeneric(node, doc,{ x, y, width }, styles) {
  // if (!text) return y;
  const style = resolveStyles(node, styles);
  console.log("Generic renderer styles for node", node.tagName, ":", style);
  const alignMap = {
  left: 'left',
  right: 'right',
  center: 'center',
  justify: 'justify'
};
  const align = alignMap[style['text-align']] || 'left';
  applyStyles(doc, style);
  console.log("Doc after applying styles:", style);

  if (node.children) {
    node.children.forEach(child => {
      if (child.type === 'text' && child.data.trim() !== '') {
        console.log(child.data,x,y,"width 111111111111", width);
        const text =getText(child.data)
        console.log("Rendering text:", text);
        doc.text(child.data,x,y,{width, align: align});
      }
    });
  }

  doc.moveDown(0.5);
//   doc.y += 10;
};
