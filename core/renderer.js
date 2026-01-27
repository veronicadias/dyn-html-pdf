// const fs = require('fs');
// const createDocument = require('./createDocument');
// const parseHtml = require('../utils/htmlParser');
// const parseCss = require('../css/cssParser');
// const renderNode = require('./nodeRenderer');

// exports.generatePdf = async ({ html, output }) => {
//     console.log("Generating PDF...", html);
//   const doc = createDocument();
//   const buffers = [];

//   doc.on('data', b => buffers.push(b));
//   doc.on('end', () => resolve(Buffer.concat(buffers)));

//   if (output) doc.pipe(fs.createWriteStream(output));

//   const dom = parseHtml(html);
//   const styles = parseCss(html);

//   dom.children.forEach(node =>
//     renderNode(node, doc, styles)
//   );

//   doc.end();
// };
const fs = require('fs');
const createDocument = require('./createDocument');
const parseHtml = require('../utils/htmlParser');
const parseCss = require('../css/cssParser');
const renderNode = require('./nodeRenderer');
const { getLayout } = require('../utils/layout');
const { get } = require('http');
// function walk(nodes, doc, styles) {
//   nodes.forEach(node => {
//     renderNode(node, doc, styles);

//     if (node.children && node.children.length) {
//       walk(node.children, doc, styles);
//     }
//   });
// }

// exports.generatePdf = ({ html, output }) => {
//   console.log("Generating PDF...", html);
//   return new Promise((resolve, reject) => {
//     if (!html) {
//       return reject(new Error('HTML no recibido'));
//     }

//     const doc = createDocument();
//     const buffers = [];

//     doc.on('data', b => buffers.push(b));
//     doc.on('end', () => resolve(Buffer.concat(buffers)));
//     doc.on('error', reject);

//     if (output) {
//       doc.pipe(fs.createWriteStream(output));
//     }

//     const dom = parseHtml(html);
//     const styles = parseCss(html);

//     dom.children.forEach(node =>
//       renderNode(node, doc, styles)
//     );

//     doc.end();
//   });
// };


function logNode(node, indent = 0) {
  const pad = ' '.repeat(indent);

  if (node.type === 'text') {
    console.log(`${pad}- TEXT: "${node.data.replace(/\n/g, '\\n')}"`);
    return;
  }

  if (node.type === 'tag') {
    console.log(`${pad}- TAG: <${node.name}>`);
    node.children?.forEach(child => logNode(child, indent + 2));
  }
}

exports.generatePdf = ({ html, output }) => {
  return new Promise((resolve, reject) => {
    const doc = createDocument();
    const buffers = [];

    doc.on('data', b => buffers.push(b));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    if (output) doc.pipe(fs.createWriteStream(output));

    const dom = parseHtml(html);
    // console.log("Parsed DOM:", dom);
    const styles = parseCss(html);
    console.log("Parsed CSS styles renderer:", styles);

    function walk(nodes) {
      nodes.forEach(node => {

logNode(node)

       // console.log("walk Rendering node:", getLayout(doc));
        renderNode(node, doc, getLayout(doc), styles);
      //  console.log("-------> \n",node.children, "\n------------")
        if (node.children) walk(node.children);
      });
    }

    walk(dom.children);

    doc.end();
  });
};

// module.exports = function renderer(doc, rootNode, options = {}) {
//   let y = options.y || doc.y;
//   const x = options.x || doc.page.margins.left;
//   const width = options.width || doc.page.width - doc.page.margins.left * 2;

//   rootNode.childNodes.forEach(node => {
//     y = require('./nodeRenderer')(doc, node, { x, y, width }) || y;
//   });
// };





