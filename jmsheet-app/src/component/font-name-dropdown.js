import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { baseFonts } from '../core/font.js';
import Dropdown from './dropdown.js';

export default class FontNameDropdown extends Dropdown {
  constructor() {
    let instance;
    const options = baseFonts.map((item) => h('div', `${cssPrefix}-item`)
      .on('click', () => {
        instance.setTitle(item.title);
        instance.change(item);
      })
      .child(item.title));
    super(baseFonts[0].title, '160px', true, 'bottom-left', ...options);
    instance = this;
  }
}
