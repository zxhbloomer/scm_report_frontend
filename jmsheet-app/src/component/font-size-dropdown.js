import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { fontSizes } from '../core/font.js';
import Dropdown from './dropdown.js';

export default class FontSizeDropdown extends Dropdown {
  constructor() {
    let instance;
    const options = fontSizes.map((size) => h('div', `${cssPrefix}-item fontSize-item`)
      .on('click', () => {
        instance.setTitle(`${size.pt}`);
        instance.change(size);
      })
      .child(`${size.pt}`));
    const custom = h('div', `${cssPrefix}-item fontSize-item`)
      .on('click', () => {
        instance.setCustomSize(custom.el.querySelector('input').value);
      })
      .child(h('input', 'inputText')
        .on('keydown', (event) => {
          if (event.keyCode === 13) {
            const value = event.target.value;
            instance.setCustomSize(value);
          }
        })
        .on('click', (event) => {
          event.stopPropagation();
        }));
    options.push(custom);
    super('10', '60px', true, 'bottom-left', ...options);
    instance = this;
  }

  setCustomSize(value) {
    if (typeof value !== 'string' || (value = value.trim()) !== '') {
      if ((value = +value) < 0) {
        vm.$Message.warning({ content: '不支持负数~' });
      } else {
        this.setTitle(`${value}`);
        this.change({ pt: value });
      }
    } else {
      vm.$Message.warning({ content: '请输入字体大小' });
    }
  }
}
