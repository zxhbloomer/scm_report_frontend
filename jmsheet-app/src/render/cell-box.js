export default class CellBox {
  constructor(x, y, width, height, padding = 0) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.padding = padding;
    this.bgcolor = '#ffffff';
    this.borderTop = null;
    this.borderRight = null;
    this.borderBottom = null;
    this.borderLeft = null;
    this.spaceCell = false;
    this.lineStart = '';
    this.lineCell = false;
    this.merge = false;
    this.hasCellBackground = true;
  }

  setLineStart(lineStart) {
    this.lineStart = lineStart;
    this.lineCell = true;
  }

  setBorders(borders) {
    const { top, bottom, left, right } = borders;
    if (top) this.borderTop = top;
    if (right) this.borderRight = right;
    if (bottom) this.borderBottom = bottom;
    if (left) this.borderLeft = left;
  }

  isMergeCell() {
    this.merge = true;
  }

  innerWidth() {
    return this.width - 3 * this.padding;
  }

  textMaxWidth() {
    return this.width - this.padding;
  }

  innerHeight() {
    return this.height - 2 * this.padding;
  }

  textx(align, cell) {
    const width = this.width;
    const padding = this.padding;
    let x = this.x;
    if (align === 'left') x += padding;
    else if (align === 'center') x += width / 2;
    else if (align === 'right') {
      x += width - padding;
      if (cell?.customSort?.enabled === true) x -= 10;
    }
    return x;
  }

  texty(align, cell, lineHeight) {
    const height = this.height;
    const padding = this.padding;
    let y = this.y;
    if (align === 'top') y += padding;
    else if (align === 'middle') y = y + height / 2 - lineHeight;
    else if (align === 'bottom') y += height - 2 * lineHeight - padding;
    return y;
  }

  topxys() {
    const { x, y } = this;
    return [[x, y], [x + this.width, y]];
  }

  rightxys() {
    const { x, y, width } = this;
    return [[x + width, y], [x + width, y + this.height]];
  }

  bottomxys() {
    const { x, y, width, height } = this;
    return [[x, y + height], [x + width, y + height]];
  }

  leftxys() {
    const { x, y } = this;
    return [[x, y], [x, y + this.height]];
  }
}
