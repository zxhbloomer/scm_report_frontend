import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { formats, assetFormats } from '../core/format.js';
import Dropdown from './dropdown.js';

export default class FormatDropdown extends Dropdown {
  constructor() {
    let instance;
    const labelArray = [];
    let options = formats.slice(0);
    options.splice(1, 0, { key: 'divider' });
    options.splice(4, 0, { key: 'divider' });
    options.splice(8, 0, { key: 'divider' });
    options = options.map((item) => {
      const option = h('div', `${cssPrefix}-item `);
      if (item.key === 'divider') {
        option.addClass('divider');
      } else {
        option.child(item.title()).on('click.stop', () => {
          instance.setTitle(item.key);
          instance.change(item);
        });
        if (item.label) {
          const label = h('div', 'label').attr('key', item.key).html(item.label);
          labelArray.push(label);
          option.child(label);
        }
      }
      return option;
    });
    super('Normal', '220px', true, 'bottom-left', ...options);
    instance = this;
    this.labelArray = labelArray;
  }

  handleOtherDropdown(options) {
    options.push(h('div', `${cssPrefix}-item divider`));
    assetFormats.forEach((item) => {
      const forbidden = x.spreadsheet.isLimitUse && (item.key === 'barcode' || item.key === 'qrcode');
      const option = h('div', `${cssPrefix}-item ${forbidden ? 'forbidden' : ''}`);
      if (forbidden) {
        option.child(item.title()).on('click.stop', () => {
          xs.sheet.custTip(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'));
        });
      } else {
        option.child(item.title()).on('click.stop', () => {
          this.title.html(item.title());
          this.hide();
          this.change(item);
        });
      }
      options.push(option);
    });
    options.push(h('div', `${cssPrefix}-item divider`));
  }

  setTitle(title) {
    let fallback = true;
    for (let i = 0; i < formats.length; i += 1) {
      if (typeof formats[i].key === 'string' && formats[i].key.toLowerCase() === title.toLowerCase()) {
        fallback = false;
        this.title.html(formats[i].title());
      }
    }
    if (fallback) {
      for (let i = 0; i < assetFormats.length; i += 1) {
        if (typeof formats[i].key === 'string' && assetFormats[i].key.toLowerCase() === title.toLowerCase()) {
          this.title.html(assetFormats[i].title());
        }
      }
    }
    this.hide();
  }

  setLabel(value) {
    this.labelArray.forEach((label) => {
      const key = label.attr('key');
      for (let i = 0; i < formats.length; i += 1) {
        if (formats[i].key === key) {
          if (!value || value.indexOf('$') === 0 || value.indexOf('#') === 0 || value.startsWith('=')) {
            label.html(formats[i].label);
          } else {
            label.html(formats[i].render(value));
          }
          break;
        }
      }
    });
  }
}
