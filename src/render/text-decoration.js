export default function drawTextDecoration(type, x, y, align, position, lineHeight, width) {
  const offset = { x: 0, y: 0 };
  if (type === 'underline') {
    offset.y = position === 'bottom' ? 0 : position === 'top' ? -(lineHeight + 2) : -lineHeight / 2;
  } else if (type === 'strike') {
    if (position === 'bottom') offset.y = lineHeight / 2;
    else if (position === 'top') offset.y = -(lineHeight / 2 + 2);
  }
  if (align === 'center') offset.x = width / 2;
  else if (align === 'right') offset.x = width;
  this.line([x - offset.x, y - offset.y], [x - offset.x + width, y - offset.y]);
}
