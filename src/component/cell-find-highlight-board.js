import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class CellFindHighlightBoard {
  constructor(data) {
    this.el = h('div', `${cssPrefix}-cell-find-highlight-board`).hide();
    this.locationRize = { top: 0, left: 0, width: 0, height: 0 };
    this.data = data;
  }
  updateLocationRize(rect) { this.locationRize = rect; }
  scrollMove() {
    const { x, y } = this.data.scroll;
    const { top, left } = this.locationRize;
    const styles = { left: `${left - x}px`, top: `${top - y}px` };
    for (const [key, value] of Object.entries(styles)) this.el.css(key, value);
  }
  show(options = {}) {
    for (const [key, value] of Object.entries(options)) this.el.css(key, value);
    this.el.show();
  }
  hide() { this.el.hide(); }
}
