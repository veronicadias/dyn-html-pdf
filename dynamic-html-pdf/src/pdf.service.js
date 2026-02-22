const fs = require('fs');
const PDFDocument = require('pdfkit');
const parseHTML = require('./html.parser');
const renderNode = require('./renderer');
// async function createPDF(html, outputPath) {
//   return new Promise((resolve, reject) => {
//     const doc = new PDFDocument({ margin: 40 });
//     const stream = fs.createWriteStream(outputPath);

//     doc.pipe(stream);

//     const elements = parseHTML(html);

//     elements.forEach(el => {
//       el.render(doc);
//     });

//     doc.end();

//     stream.on('finish', resolve);
//     stream.on('error', reject);
//   });
// }
// function renderTextWithStyles(doc, el, size) {
//   const style = el.attribs?.style || '';

//   const align = style.includes('center') ? 'center' : 'left';

//   doc.fontSize(size);

//   el.children?.forEach(child => {
//     // texto plano
//     if (child.type === 'text') {
//       doc.font('Helvetica')
//         .text(child.data.trim(), { continued: true, align });
//     }

//     // strong
//     if (child.name === 'strong') {
//       doc.font('Helvetica-Bold')
//         .text(child.children[0]?.data, { continued: true, align });
//     }

//     // span con color
//     if (child.name === 'span') {
//       const spanStyle = child.attribs?.style || '';

//       const colorMatch = spanStyle.match(/rgb\((.*?)\)/);

//       if (colorMatch) {
//         const rgb = colorMatch[1]
//           .split(',')
//           .map(x => parseInt(x.trim()));

//         doc.fillColor(rgb);
//       }

//       doc.text(child.children[0]?.data, { continued: true, align });
//       doc.fillColor('black');
//     }
//   });

//   doc.text('');
//   doc.moveDown();
// }

// function renderNode(doc, node) {
//   if (!node) return;

//   // 👉 Saltos de línea
//   if (node.name === 'br') {
//     doc.moveDown();
//     return;
//   }

//   if (node.type === 'text') {
//     const text = node.data?.trim();
//     if (text) doc.text(text);
//     return;
//   }

//   switch (node.name) {
//     case 'h1':
//       renderTextWithStyles(doc, node, 20);
//       break;

//     case 'h2':
//       renderTextWithStyles(doc, node, 16);
//       break;

//     case 'p':
//       node.children?.forEach(child => renderNode(doc, child));
//       doc.moveDown();
//       break;
//     // case 'a':
//     //   result.push(link($, el));
//     //   break;
//   }
// }
function createPDF(html, path) {
  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(fs.createWriteStream(path));

  const nodes = parseHTML(html);
  console.log(nodes.bodyStyle);

  nodes.body?.forEach(node => {
    renderNode(doc, node);
  });

//   const textHeight = doc.heightOfString(text, { width: 180 });

//   const height = Math.max(textHeight + 40, 100);
  if (nodes.bodyStyle.includes('border')) {
    console.log('*************Dibujando borde');
    doc.rect(10, 10, 590, doc.y+10).stroke();
  }

  console.log('PDF creado en:', doc.x, doc.y);
  doc.end();
}

module.exports = createPDF;
