module.exports = ($, el) => ({
  render: (doc) => {
    const text = $(el).text().trim();
    const href = $(el).attr('href');

    doc.fillColor('blue')
      .text(text, { link: href, underline: true });

    doc.fillColor('black');
    doc.moveDown();
  }
});
