const cheerio = require('cheerio');

const heading = require('./elements/heading');
const paragraph = require('./elements/paragraph');
const link = require('./elements/link');
const table = require('./elements/table');
const div = require('./elements/div');

// function parseHTML(html) {
//   const $ = cheerio.load(html);
//   const result = [];

//   $('body').children().each((i, el) => {
//     const tag = el.tagName;

//     switch (tag) {
//       case 'h1':
//       case 'h2':
//       case 'h3':
//         result.push(heading($, el));
//         break;

//       case 'p':
//         result.push(paragraph($, el));
//         break;

//       case 'a':
//         result.push(link($, el));
//         break;

//       case 'table':
//         result.push(table($, el));
//         break;

//       case 'div':
//         result.push(div($, el));
//         break;
//     }
//   });

//   return result;
// }

function parseHTML(html) {
  const $ = cheerio.load(html);
  const bodyStyle = $('body').attr('style');
  const result = {body:$('body').contents().toArray(), bodyStyle}

  return result;
}

module.exports = parseHTML;
