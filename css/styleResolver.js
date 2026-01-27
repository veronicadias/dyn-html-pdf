// module.exports = function resolveStyles(node, styles) {
//   return {
//     ...styles[node.name],
//     ...styles[`#${node.attribs?.id}`],
//     ...styles[`${node.parent?.attribs?.id} ${node.name}`]
//   };
// };
// ✔ acá se decide border
// ✔ acá se decide bold
// ✔ acá se decide align

const cssParser = require('./cssParser');

module.exports = function styleResolver(node, styles = {}) {
  // let styles = {};
  let parseo;
 // console.log(node,"Resolving styles for node11111:", node.tagName, node.attribs['style']);

  if (node.getAttribute) {
    console.log("node.getAttribute styles for node:", node.getAttribute);
    // style=""
    const inline = node.getAttribute('style');
    console.log("Inline styles parsed:", inline);
    if (inline) styles = { ...styles, ...cssParser(inline) };

    // HTML legacy
    if (node.getAttribute('align'))
      styles['text-align'] = node.getAttribute('align');

    if (node.tagName === 'b' || node.tagName === 'strong')
      styles['font-weight'] = 'bold';

    if (node.getAttribute('border'))
      styles.border = parseInt(node.getAttribute('border'));
  } else {
    console.log("No getAttribute method on node:", node);
    styles = node?.attribs?.['style']?.split(';')
    .map(r => r.trim())
    .filter(Boolean)
    .reduce((obj, rule) => {
      let [prop, value] = rule.split(':').map(s => s.trim());

      if (!prop || !value) return obj;

      // convertir px a número
      if (typeof value === 'string') {
        value = value.replace(/^['"]|['"]$/g, '');
      }

      console.log("Value after px conversion:", value);
      // convertir px a número
      if (typeof value === 'string' && value.endsWith('px')) {
        value = parseFloat(value);
      }

      // quitar comillas
      // value = value.replace(/^['"]|['"]$/g, '');

      obj[prop] = value;
      return obj;
    }, {});
    console.log("Resolved styles for node:", parseo);
  }
  // console.log(node.getAttribute('align'),"Resolved styles for node", node.tagName, ":", styles);

  return styles;
};
