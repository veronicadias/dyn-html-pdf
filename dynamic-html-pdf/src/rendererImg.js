function renderImage(doc, el) {
  // console.log('renderImage----', el.attribs?.src);
  // const src = $(el).attr('src');
  const src = el.attribs?.src
  const style = el.attribs?.style || '';
  console.log('style img----', style);

  // const align = style.includes('center') ? 'center' : 'left';

  if (!src) return;

  try {
    const pageWidth = doc.page.width;
    const margin = 50;
    // const imgWidth = 200;
    let result = {};
    style.split(';').forEach(rule => {
      if (!rule.trim()) return;

      let [key, value] = rule.split(':').map(s => s.trim());

      if (!key || !value) return;

      // convertir px a número
      if (value.endsWith('px')) {
        value = parseInt(value.replace('px', ''), 10);
      }

      result[key] = value;
    });
    console.log('result img----', result);
    // result['text-align'] || 'left';
    const imgWidth = result.width || 200;

    let x = margin;

    // if (style.includes('center') || style.includes('justify')) {
    //   x = (pageWidth - imgWidth) / 2;
    // }

    // if (style.includes('right')) {
    //   x = pageWidth - imgWidth - margin;
    // }
    if (['center', 'justify'].includes(result['text-align'])) {
      x = (pageWidth - imgWidth) / 2;
    }

    if (result['text-align'] == 'right') {
      x = pageWidth - imgWidth - margin;
    }

    doc.image(src, x, doc.y, { width: imgWidth });

    // return y + 130;
    // doc.image(src, {
    //   fit: [500, 300],
    //   align: 'center'
    // });

    // doc.moveDown();
  } catch (err) {
    console.error('Error cargando imagen:', err);
    throw err;
  }
}

module.exports = renderImage;
