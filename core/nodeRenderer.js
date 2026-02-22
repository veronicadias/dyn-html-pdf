const renderParagraph = require('../renderers/paragraph');
const renderImage = require('../renderers/image');
const renderHeader = require('../renderers/header');
const renderGeneric = require('../renderers/generic');
const renderTable = require('../renderers/table');
const renderBox = require('../renderers/box');

module.exports = function renderNode(node, doc, {x, y, width}, styles) {
  if (node.type === 'tag') {
  //  console.log("=======================\n", node.type,"Rendering node:", node.name);
    switch (node.name) {
      // case 'br':
      //   doc.moveDown(0.5);
      //   return;
      case 'table':
        return renderTable(node, doc, styles);
      case 'p':
        return renderParagraph(node, doc, styles);

      case 'img':
        return renderImage(node, doc);
      case 'h1':
        return renderHeader(node, doc);
      case 'h2':
        return renderHeader(node, doc);
      case 'h3':
        return renderHeader(node, doc);
      case 'h4':
        return renderHeader(node, doc);
      case 'h5':
        return renderHeader(node, doc);
      case 'h6':
        return renderHeader(node, doc);

      case 'div':
        if (node.attribs?.id === 'pageHeader') {
          return renderHeader(node, doc);
        }
        if (styles.border) {
          return renderBox(doc, node, styles);
        }
       return renderGeneric(node, doc, {x, y, width}, styles);
    }
  }
};


// const styleResolver = require('../css/styleResolver');

// const renderParagraph = require('../renderers/paragraph');
// const renderImage = require('../renderers/image');
// const renderHeader = require('../renderers/header');
// const renderFooter = require('../renderers/footer');
// const renderGeneric = require('../renderers/generic');
// const renderTable = require('../renderers/table'); // NUEVO
// const renderBox = require('../renderers/box');     // NUEVO

// module.exports = function nodeRenderer(doc, node, ctx) {
//   if (!node.tagName) return ctx.y;

//   const styles = styleResolver(node);

//   switch (node.tagName) {
//     case 'table':
//       return renderTable(doc, node, ctx, styles);

//     case 'div':
//       if (styles.border) {
//         return renderBox(doc, node, ctx, styles);
//       }
//       return renderGeneric(doc, node, ctx, styles);

//     case 'p':
//       return renderParagraph(doc, node, ctx, styles);

//     case 'img':
//       return renderImage(doc, node, ctx);

//     default:
//       return renderGeneric(doc, node, ctx, styles);
//   }
// };
