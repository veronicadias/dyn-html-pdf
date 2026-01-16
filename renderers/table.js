// const getText = require('../utils/textUtils');

// module.exports = function renderTable(node, doc, styles) {
//     console.log("Rendering table node", styles);
//   const rows = node.children.filter(n => n.name === 'tr');
//   if (!rows.length) return;

//   const pageWidth =
//     doc.page.width - doc.page.margins.left - doc.page.margins.right;

//   const colCount =
//     rows[0].children.filter(c => c.name === 'td' || c.name === 'th').length;

//   const colWidth = pageWidth / colCount;
//   const rowHeight = 18;

//   let x = doc.x;
//   let y = doc.y;

//   rows.forEach((row, rowIndex) => {
//     const cells = row.children.filter(c => c.name === 'td' || c.name === 'th');

//     // salto de página automático
//     if (y + rowHeight > doc.page.height - doc.page.margins.bottom) {
//       doc.addPage();
//       y = doc.y;
//     }

//     cells.forEach((cell, colIndex) => {
//       const cellX = x + colIndex * colWidth;

//       // fondo header
//       if (cell.name === 'th') {
//         doc
//           .rect(cellX, y, colWidth, rowHeight)
//           .fillAndStroke('#eeeeee', 'black');
//         doc.fillColor('black').font('Helvetica-Bold');
//       } else {
//         doc.rect(cellX, y, colWidth, rowHeight).stroke();
//         doc.font('Helvetica');
//       }

//       doc.text(getText(cell), cellX + 4, y + 4, {
//         width: colWidth - 8,
//         align: 'left'
//       });
//     });

//     y += rowHeight;
//   });

//   doc.moveDown();
// };

module.exports = function renderTable(doc, tableNode, { x, y, width }) {
  const rows = tableNode.querySelectorAll('tr');

  const colCount = Math.max(
    ...rows.map(r =>
      r.querySelectorAll('td').reduce(
        (sum, td) => sum + (parseInt(td.getAttribute('colspan')) || 1),
        0
      )
    )
  );

  const colWidth = width / colCount;
  let cursorY = y;

  rows.forEach(row => {
    let cursorX = x;
    let rowHeight = 0;

    row.querySelectorAll('td').forEach(cell => {
      const colspan = parseInt(cell.getAttribute('colspan')) || 1;
      const cellWidth = colWidth * colspan;
      const text = cell.text.trim();

      const h =
        doc.heightOfString(text, { width: cellWidth - 10 }) + 10;

      rowHeight = Math.max(rowHeight, h);

      doc.rect(cursorX, cursorY, cellWidth, h).stroke();
      doc.text(text, cursorX + 5, cursorY + 5, {
        width: cellWidth - 10,
        align: 'center'
      });

      cursorX += cellWidth;
    });

    cursorY += rowHeight;
  });

  return cursorY + 6;
};
