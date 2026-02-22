module.exports = ($, el) => ({
  render: (doc) => {
    const text = $(el).text().trim();
    if (text) {
      doc.fontSize(12).text(text);
      doc.moveDown();
    }
  }
});
