// Paper dimensions are expressed in millimetres; legacy values and order are preserved.
export const paperSizes = [
  { key: 'A4', value: 'A4 : 210mmx297mm', w: 210, h: 297 },
  { key: 'A3', value: 'A3 : 297mmx420mm', w: 297, h: 420 },
  { key: 'Letter', value: 'Letter : 216mmx279mm', w: 216, h: 279 },
  { key: 'Legal', value: 'Legal : 216mmx355mm', w: 216, h: 355 },
  { key: 'Executive', value: 'Executive : 184mmx266mm', w: 184, h: 266 },
];

function getDpi() {
  const result = new Array();
  if (window.screen.deviceXDPI != null) {
    result[0] = window.screen.deviceXDPI;
    result[1] = window.screen.deviceYDPI;
  } else {
    const element = document.createElement('DIV');
    element.style.cssText = 'width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden';
    document.body.appendChild(element);
    result[0] = parseInt(element.offsetWidth);
    result[1] = parseInt(element.offsetHeight);
    element.parentNode.removeChild(element);
  }
  return result;
}

function getWidthPixels(height, margin) {
  const dpi = getDpi();
  if (!margin && margin != 0) margin = 10;
  return Math.ceil((height - 2 * margin) / 25.41 * dpi[0]);
}

function getHeightPixels(width, margin) {
  const dpi = getDpi();
  if (!margin && margin != 0) margin = 10;
  return Math.ceil((width - 2 * margin) / 25.41 * dpi[1]);
}

export { getWidthPixels, getHeightPixels };
export default { paperSizes, getWidthPixels, getHeightPixels };
