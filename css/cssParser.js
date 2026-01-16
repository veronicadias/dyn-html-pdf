const css = require('css');

module.exports = function parseCss(html) {
  const match = html.match(/<style[^>]*>([\s\S]*?)<\/style>/);
  if (!match) return {};

  const ast = css.parse(match[1]);
  const map = {};

  ast.stylesheet.rules.forEach(rule => {
    rule.selectors?.forEach(sel => {
      map[sel] = {};
      rule.declarations.forEach(d => {
        map[sel][d.property] = d.value;
      });
    });
  });
  console.log("Parsed CSS Map:", map);

  return map;
};
// module.exports = function cssParser(styleText = '') {
//   const styles = {};

//   styleText.split(';').forEach(rule => {
//     const [key, value] = rule.split(':').map(v => v && v.trim());
//     if (key && value) styles[key] = value;
//   });
//   console.log("Parsed inline styles:", styles);

//   return styles;
// };
