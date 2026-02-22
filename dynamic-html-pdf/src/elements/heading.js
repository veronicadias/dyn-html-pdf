module.exports = ($, el) => ({
  render: (doc) => {
    doc.fontSize(16)
    //   .text($(el).text().trim(), { align: 'center' });
    $(el).contents().each((i, child) => {
      if (child.type === 'text') {
        doc.font('Helvetica')
          .text(child.data.trim(), { continued: true });
      }

      if (child.name === 'strong') {
        doc.font('Helvetica-Bold')
          .text($(child).text(), { continued: true });
      }
    });

    doc.moveDown();
  }
});
