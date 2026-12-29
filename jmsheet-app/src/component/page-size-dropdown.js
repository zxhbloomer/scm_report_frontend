import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Dropdown from './dropdown.js';

function getOptions(pageSize, pageSizes) {
  const options = [];
  let remaining = pageSizes || [10, 20, 30];
  if (pageSize) {
    options.push(pageSize);
    remaining = remaining.filter((item) => item != pageSize);
  }
  for (const item of remaining) {
    options.push(item);
  }
  return options;
}

export default class PageSizeDropdown extends Dropdown {
  constructor(pageSize, pageSizes) {
    let instance;
    const items = getOptions(pageSize, pageSizes).map((size) => ({
      key: size,
      title: `每页${size}条`,
    }));
    const options = items.map((item) => h('div', `${cssPrefix}-item`)
      .on('click', () => {
        instance.setTitle(`${item.title}`);
        item.type = 'pageSize';
        instance.change(item);
      })
      .child(`${item.title}`));
    super(items[0].title, '100px', true, 'page-size', ...options);
    instance = this;
  }

  setRealPageSize(pageSize) {
    super.setTitle(`每页${pageSize}条`);
  }

  resetOptions(pageSize, pageSizes) {
    const items = getOptions(pageSize, pageSizes).map((size) => ({
      key: size,
      title: `每页${size}条`,
    }));
    const options = items.map((item) => h('div', `${cssPrefix}-item`)
      .on('click', () => {
        this.setTitle(`${item.title}`);
        item.type = 'pageSize';
        this.change(item);
      })
      .child(`${item.title}`));
    this.contentEl.html('').children(...options);
  }

  hideme() {
    console.log('this.el', this.el);
  }
}
