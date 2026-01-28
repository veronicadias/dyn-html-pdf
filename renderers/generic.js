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
  const align = alignMap?.[style?.['text-align']] || 'left';
  applyStyles(doc, style);
  console.log("Doc after applying styles:", style);

  if (node.children) {
    node.children.forEach(child => {
      if (child.type === 'text' && child.data.trim() !== '' || (child.type === "tag" && child.name ==="br")  ) {
        console.log(child.data,x,y,"width 111111111111", width);
        child.data = child.data.trim();
        const yy =getText(child, y)
      //  console.log("Rendering text:", text);


      console.log("YYYYYYYYYYYYYYY", yy)



        doc.text(child.data,x,yy,{width, align: align, continue: true});
        // const text =getText(child.data)
        // console.log("Rendering text:", text);
        // doc.text(child.data,{width, align: align});
      }
    });
  }

  doc.moveDown(0.5);
//   doc.y += 10;
};


// if (node.children) {
//   node.children.forEach(child => {
//     // TEXTO
//     if (child.type === 'text' && child.data.trim() !== '') {
//       doc.text(child.data, {
//         width,
//         align,
//         continued: true   // 👈 clave para que no baje de línea solo
//       });
//       return;
//     }

//     // <br>
//     if (child.type === 'tag' && child.name === 'br') {
//       doc.text('\n');   // o doc.moveDown(0.7)
//       return;
//     }

//     // otros tags anidados
//     if (child.type === 'tag' && child.children?.length) {
//       renderGeneric(child, doc, { x, y: doc.y, width }, styles);
//     }
//   });
// }

// // salto al final del div
// doc.text('\n');
