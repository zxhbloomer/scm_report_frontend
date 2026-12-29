export function setImageStyle(element, type) {
  switch (+type) {
    case 0:
      element.attr('style', 'object-fit:cover;object-position:left top;position:absolute;height:100%;width:100%;');
      break;
    case 1:
      element.attr('style', 'object-fit:contain;object-position:left top;position:absolute;height:100%;width:100%;');
      break;
    case 2:
      element.attr('style', 'width:100%;height:auto;position:absolute;top:50%;transform:translate(0,-50%);');
      break;
    case 3:
      element.attr('style', 'height:100%;width:auto;position:absolute;left:50%;transform:translate(-50%,0);');
      break;
    case 4:
    default:
      element.attr('style', 'position:absolute;object-fit:contain;object-position:center center;height:100%;width:100%;');
      break;
    case 5:
      element.attr('style', 'position:absolute;width:100%;height:100%;');
  }
}

export default setImageStyle;
