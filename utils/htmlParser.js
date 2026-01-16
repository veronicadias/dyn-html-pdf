const { parseDocument } = require('htmlparser2');

module.exports = function parseHtml(html) {
  return parseDocument(html, {
    decodeEntities: true
  });
};

// const { parse } = require('node-html-parser');

// module.exports = function htmlParser(html) {
//   if (!html) throw new Error('HTML undefined');
//   return parse(html, {
//     lowerCaseTagName: true,
//     comment: false
//   });
// };