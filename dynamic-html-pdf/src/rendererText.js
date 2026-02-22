function renderText(doc, el, size) {
  let result = {};
  console.log(el.children[0]?.data,'renderText22222----', el.name, el.attribs?.style);
  console.log(el.children[0]?.data?.trim(),'renderText----', el.name, el.attribs?.style);
  const style = el.attribs?.style || '';
  let underline;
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

  const align = result['text-align'] || 'left';
  const sizeResult = result['font-size'] || size;

  doc.fontSize(sizeResult);

  // if (el.name === 'u') {
  //   underline = true;
  // }
  const spanStyle = el.attribs?.style || '';
  const colorMatch = spanStyle.match(/rgba?\((.*?)\)/);
  // console.log('colorMatch----', colorMatch);
  if (colorMatch) {
        const rgb = colorMatch[1]
          .split(',')
          .map(x => parseInt(x.trim()));
        doc.fillColor(rgb);
  }
  doc.text(el.children[0]?.data?.trim(), { continued: true, align, underline });
  doc.fillColor('black');
  if(el.children) {
    el.children?.forEach(child => {
      // texto plano
      if (child.type === 'text') {
        doc.font('Times-Roman')
          // .text(child.data.trim(), { continued: true, align });
      }
  
      // strong
      if (child.name === 'strong') {
        doc.font('Times-Bold')
          // .text(child.children[0]?.data, { continued: true, align });
      }
      if (child.name === 'u') {
        doc.font('Times-Roman')
          .text(child.children[0]?.data, {
            continued: true,
            underline: true
        });
      }
  
      // span con color
      // console.log('child----', child.name, child.attribs?.style);
      // if (child.name === 'span') {
        const spanStyle = child.attribs?.style || '';
  
        const colorMatch = spanStyle.match(/rgb\((.*?)\)/);
        // console.log('colorMatch----', colorMatch);
  
        if (colorMatch) {
          const rgb = colorMatch[1]
            .split(',')
            .map(x => parseInt(x.trim()));
  
          doc.fillColor(rgb);
        }
  
        // doc.text(child.children?.[0]?.data, { continued: true, align });
        doc.fillColor('black');
      // }
    });
  } else {
    // style.split(';').forEach(rule => {
    //   if (!rule.trim()) return;

    //   let [key, value] = rule.split(':').map(s => s.trim());

    //   if (!key || !value) return;

    //   // convertir px a número
    //   if (value.endsWith('px')) {
    //     value = parseInt(value.replace('px', ''), 10);
    //   }

    //   result[key] = value;
    // });

    // const align = result['text-align'] || 'left';
    // const sizeResult = result['font-size'] || size;

    // doc.fontSize(sizeResult);

    if (el.name === 'u') {
      underline = true;
    }
    const spanStyle = el.attribs?.style || '';
    const colorMatch = spanStyle.match(/rgba?\((.*?)\)/);
    // console.log('colorMatch----', colorMatch);
    if (colorMatch) {
          const rgb = colorMatch[1]
            .split(',')
            .map(x => parseInt(x.trim()));
          doc.fillColor(rgb);
    }
    doc.text(el.children[0]?.data?.trim(), { continued: true, align, underline });
    doc.fillColor('black');
  }

  doc.text('');
  doc.moveDown();
}
module.exports = renderText;