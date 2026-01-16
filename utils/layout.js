module.exports.getLayout = function (doc) {
  const { left, right, top } = doc.page.margins;

  return {
    x: left,
    y: doc.y || top,
    width: doc.page.width - left - right
  };
};