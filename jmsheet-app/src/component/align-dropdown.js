import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';
import Dropdown from './dropdown.js';

export default class AlignDropdown extends Dropdown {
  constructor(items, initialKey) {
    const title = new Icon(`align-${initialKey}`);
    let instance;
    const options = items.map((key) => h('div', `${cssPrefix}-item`)
      .child(new Icon(`align-${key}`))
      .on('click', () => {
        instance.setTitle(key);
        instance.change(key);
      }));
    super(title, 'auto', true, 'bottom-left', ...options);
    instance = this;
  }

  setTitle(key) {
    this.title.setName(`align-${key}`);
    this.hide();
  }
}
