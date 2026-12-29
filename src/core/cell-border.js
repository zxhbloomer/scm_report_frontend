// Adds one border edge to a cell style without changing the other style entries.
import helper from './helper.js';

export default function setCellBorder(row, col, border) {
  const styles = this.styles;
  const cell = this.rows.getCellOrNew(row, col);
  let style = {};
  if (cell.style !== undefined) style = helper.cloneDeep(styles[cell.style]);
  if (style.border) Object.assign(style.border, Object.assign({}, border));
  else Object.assign(style, { border });
  cell.style = this.addStyle(style);
}
