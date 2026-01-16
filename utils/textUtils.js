// module.exports = function getText(node) {
//   return node.children
//     ?.filter(c => c.type === 'text')
//     .map(c => c.data)
//     .join('') || '';
// };
function getText(node) {
  let text = '';

  if (node.type === 'text') {
    // console.log("Text node data:", node.data);
    return node.data;
  }

  if (node.type === 'tag' && node.name === 'br') {
    return '\n';
  }

  if (node.children) {
    node.children.forEach(child => {
      text += getText(child);
      // console.log("Child text:", text);
    });
  }

  return text;
}

module.exports = getText;
