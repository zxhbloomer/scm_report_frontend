import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';

const printItems = ['print', 'print_current', 'zoom_print', 'all_zoom_print'];

export default class PrintDropdown {
  constructor(tag, exportDisabled) {
    this.tag = tag;
    this.exportDisabled = exportDisabled;
    this.change = () => {};
    const label = translate(`rpBar.${tag.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`);
    const wrapper = h('div', 'ty-bar-btn').css('overflow', 'visible').css('z-index', 999);
    const holder = h('div').css('position', 'relative');
    const button = h('button', tag).html(label);
    holder.child(button);
    wrapper.child(holder);
    this.itemList = h('div', 'dropdown-list dropdown-print-list').css('display', 'none');
    this.initDropdownItem(printItems);
    holder.child(this.itemList);
    holder.child(h('div').css('clear', 'both'));
    wrapper.on('mouseover', () => {
      this.itemList.show();
    }).on('mouseout', () => {
      this.itemList.hide();
    });
    this.el = wrapper;
  }

  initDropdownItem(items) {
    for (const item of items) {
      const label = translate(`rpBar.${item.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`);
      const option = h('div', `dropdown-item ${''}`);
      option.attr('id', label);
      if (this.exportDisabled == 1 && item !== 'exportExcel_all') option.addClass('jm-disabled');
      option.html(label).on('click', () => {
        if (this.exportDisabled == 1) {
          if (item === 'exportExcel_all') this.change(item);
          else this.change('tip', '此功能已禁用');
        } else {
          this.change(item);
        }
      });
      this.itemList.child(option);
    }
  }

  initPage(page) {
    this.page = page;
  }

  change(changed) {
    console.log(changed);
  }

  setState(state) {
    this.el.disabled(state);
  }
}
