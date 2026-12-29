import { createElement as h } from './element.js';
import Suggest from './suggest.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class FormSelect {
  constructor(key, items, width, getTitle = (value) => value, onSelect = () => {}) {
    this.key = key;
    this.getTitle = getTitle;
    this.vchange = () => {};
    this.el = h('div', `${cssPrefix}-form-select`);
    this.suggest = new Suggest(
      items.map((item) => ({ key: item, title: this.getTitle(item) })),
      (item) => {
        this.itemClick(item.key);
        onSelect(item.key);
        this.vchange(item.key);
      },
      width,
      this.el,
    );
    this.el.children(
      this.itemEl = h('div', 'input-text').html(this.getTitle(key)),
      this.suggest.el,
    ).on('click', () => this.show());
  }

  show() {
    this.suggest.search('');
  }

  itemClick(key) {
    this.key = key;
    this.itemEl.html(this.getTitle(key));
  }

  val(value) {
    if (value !== undefined) {
      this.key = value;
      this.itemEl.html(this.getTitle(value));
      return this;
    }
    return this.key;
  }
}
