function renderLink(doc, el) {
  const text = el.children[0]?.data || '';
  const href = el.attribs?.href;
  doc.fontSize(12);

  // 👉 simulamos botón
  const x = doc.x;
  const y = doc.y;

//   doc.rect(x, y, 250, 20)
//     .fill('#039be5');

  doc.fillColor('blue')
    .text(text, x + 5, y + 5, {
      link: href,
      underline: false
    });

//   doc.fillColor('black');
  // doc.moveDown(2);
}

module.exports = renderLink;