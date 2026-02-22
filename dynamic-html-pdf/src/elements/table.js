module.exports = ($, table) => ({
  render: (doc) => {
    const rows = [];

    $(table).find('tr').each((i, tr) => {
      const cols = [];
      $(tr).find('th, td').each((j, cell) => {
        cols.push($(cell).text().trim());
      });
      rows.push(cols);
    });

    let y = doc.y;
    const colWidth = 150;

    rows.forEach(row => {
      let x = doc.x;

      row.forEach(cell => {
        doc.rect(x, y, colWidth, 20).stroke();
        doc.text(cell, x + 5, y + 5, { width: colWidth - 10 });
        x += colWidth;
      });

      y += 20;
    });

    doc.moveDown(rows.length);
  }
});
