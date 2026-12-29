import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';
import ColorDropdown from './color-dropdown.js';
import LineStyleDropdown from './line-style-dropdown.js';

const borderModes = ['all', 'inside', 'horizontal', 'vertical', 'outside'];
const borderSides = ['left', 'top', 'right', 'bottom', 'none'];

function table(...rows) {
  return h('table', '').child(h('tbody', '').children(...rows));
}

function borderCell(palette, mode) {
  return h('td', '').child(
    h('div', `${cssPrefix}-border-palette-cell`)
      .child(new Icon(`border-${mode}`))
      .on('click', () => {
        palette.mode = mode;
        const selectedMode = palette.mode;
        const style = palette.style;
        const color = palette.color;
        palette.change({ mode: selectedMode, style, color });
      }),
  );
}

function notifyChange(palette) {
  const { mode, style, color } = palette;
  palette.change({ mode, style, color });
}

export default class BorderPalette {
  constructor() {
    this.color = '#000';
    this.style = 'thin';
    this.mode = 'all';
    this.change = () => {};
    this.ddColor = new ColorDropdown('line-color', this.color, false);
    this.ddColor.change = (color) => {
      this.color = color;
      notifyChange(this);
    };
    this.ddType = new LineStyleDropdown(this.style);
    this.ddType.change = (lineStyle) => {
      this.style = lineStyle[0];
      notifyChange(this);
    };
    this.el = h('div', `${cssPrefix}-border-palette`);
    const firstRow = h('tr', '').children(
      ...borderModes.map((mode) => borderCell(this, mode)),
    );
    const secondRow = h('tr', '').children(
      ...borderSides.map((mode) => borderCell(this, mode)),
    );
    const left = h('td', `${cssPrefix}-border-palette-left`).child(
      table(firstRow, secondRow),
    );
    const right = h('td', `${cssPrefix}-border-palette-right`).children(
      h('div', `${cssPrefix}-toolbar-btn`).child(this.ddColor.el),
      h('div', `${cssPrefix}-toolbar-btn`).child(this.ddType.el),
    );
    const root = table(h('tr', '').children(left, right));
    this.el.child(root);
  }
}
