import { Element, createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class Icon extends Element {
  constructor(name) {
    super('div', `${cssPrefix}-icon`);
    this.iconNameEl = h('div', `${cssPrefix}-icon-img ${name}`);
    if (name === 'view') {
      this.iconNameEl.child(h('a').attr({
        id: 'toolbarViewBtn',
        target: '_blank',
        href: '',
      }));
    }
    this.child(this.iconNameEl);
  }

  setName(name) {
    this.iconNameEl.el.className = `${cssPrefix}-icon-img ${name}`;
  }
}
