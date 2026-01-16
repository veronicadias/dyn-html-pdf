const PDFDocument = require('pdfkit');

module.exports = function createDocument(options = {}) {
  return new PDFDocument({
    size: 'A4',
    margin: 40,
    ...options
  });
};