import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';

const exportItems = [
  'exportExcel_all',
  'exportExcel_bigData',
  'exportText_pdf',
  'exportExcel_pdf',
  'export_img',
];

export default class ExportDropdown {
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
    this.itemList = h('div', 'dropdown-list').css('display', 'none');
    this.initDropdownItem(exportItems);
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
      const restricted = x.spreadsheet.isLimitUse && item === 'exportExcel_bigData';
      const option = h('div', `dropdown-item ${restricted ? 'forbidden' : ''}`);
      option.attr('id', label);
      if (this.exportDisabled == 1 && item !== 'exportExcel_all') option.addClass('jm-disabled');
      if (restricted) {
        option.html(label).on('click', () => {
          this.change('tip', decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'));
        });
      } else {
        option.html(label).on('click', () => {
          if (this.exportDisabled == 1) {
            if (item === 'exportExcel_all') this.change(item);
            else this.change('tip', '此功能已禁用');
          } else {
            this.change(item);
          }
        });
      }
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
