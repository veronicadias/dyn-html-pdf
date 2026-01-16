// const generatePdfFromHtml = require('./htmlToPdf');
// const generatePdfFromHtml = require('./core/renderer');

// module.exports = {
//   generatePdfFromHtml
// };
const { generatePdf } = require('./core/renderer');

module.exports = {
  generatePdf
};

// const PDFDocument = require('pdfkit');
// const htmlParser = require('./utils/htmlParser');
// const renderer = require('./core/renderer');

// module.exports = function generatePdf(html, stream) {
//   const doc = new PDFDocument({ margin: 50 });
//   doc.pipe(stream);

//   const dom = htmlParser(html);
//   renderer(doc, dom);

//   doc.end();
// };

// module.exports.generatePdf = function ({ html, stream, options = {} }) {
//   if (!html) throw new Error('html is required');
//   if (!stream) throw new Error('stream is required');

//   const doc = new PDFDocument({
//     margin: options.margin || 50
//   });

//   doc.pipe(stream);

//   const dom = htmlParser(html);

//   renderer(doc, dom, options);

//   doc.end();
// };
