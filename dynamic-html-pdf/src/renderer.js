// renderer.js
const renderText = require('./rendererText');
const renderLink = require('./rendererLink');
const renderImg = require('./rendererImg');
function renderNode(doc, node, rect = null) {
  if (!node) return;

  // 👉 BR
  if (node.name === 'br') {
    doc.moveDown();
    return;
  }

  // 👉 texto suelto
  if (node.type === 'text') {
    const text = node.data?.trim();
    if (text) doc.text(text);
    return;
  }

  switch (node.name) {
    case 'h1':
      renderText(doc, node, 20);
      break;

    case 'h2':
      // renderText(doc, node, 16);
      if (node.children) {
        node.children?.forEach(child => renderNode(doc, child));
      } else {
        renderText(doc, node, 12);
      }
      break;
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
      renderText(doc, node, 14);
      break;
    case 'span':
      renderText(doc, node, 12);
      break;
    // case 'u':
    //   renderText(doc, node, 12);
    //   break;
    case 'p':
      if (node.children) {
        node.children?.forEach(child => renderNode(doc, child));
      } else {
        renderText(doc, node, 12);
      }
      // doc.moveDown();
      break;

    case 'a':
      renderLink(doc, node);
      break;
    case 'img':
      renderImg(doc, node);
      break;
    default:
      renderText(doc, node, 12);
      break;
  }
}

module.exports = renderNode;
