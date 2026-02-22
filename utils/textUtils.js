// module.exports = function getText(node) {
//   return node.children
//     ?.filter(c => c.type === 'text')
//     .map(c => c.data)
//     .join('') || '';
// };
function getText(node, y) {
  let text = '';

      console.log("NODE TYPE", node.type)
      console.log("NODE NAME", node.name)

      console.log("NODE PREV", node.prev)

     const  aa = node.prev

  if (node.type === 'tag' && node.name === 'br' 
    || aa?.type === 'tag' && aa?.name === 'br'  ) {

    console.log("ACACASCASCACASC", y)



  
  return (+y+15)

  }
  if (node.type === 'text') {
    // CAMBIO CON ROMI
    // return y 
  // CAMBIO CON ROMI
    node.data = node.data.trim();
    console.log("Text node data:", node.data);
    return node.data;
  }

  if (node.children) {
    node.children.forEach(child => {
      text += getText(child);
      console.log("Child text:", text);
    });
  }

return y

 // return text;
}

module.exports = getText;
