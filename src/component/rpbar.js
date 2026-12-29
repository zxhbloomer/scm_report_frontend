import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import PaginationButton from './pagination-button.js';
import PaginationInput from './pagination-input.js';
import PageSizeDropdown from './page-size-dropdown.js';
import PrintDropdown from './print-dropdown.js';
import ExportDropdown from './export-dropdown.js';
import PrintQualitySlider from './print-quality-slider.js';

function divider() {
  return h('div', `${cssPrefix}-toolbar-divider`);
}

export default class RpBar {
  constructor(data, widthFn, isHide = false) {
    const settings = data.settings;
    const page = settings.page || 1;
    const total = settings.total || 1;
    const count = settings.count || 0;
    const pageSizeList = settings.pageSizeList;
    const defaultPageSize = data.getDefaultPageSize();
    const exportDisabled = settings.exportDisabled;
    this.data = data;
    this.change = function() {};
    this.widthFn = widthFn;
    this.isHide = isHide;
    this.el = h('div', 'ty-bar-container');
    this.btns = h('div').css('display', 'inline-flex');
    this.items = [
      this.btn_first = new PaginationButton('first'), divider(),
      this.btn_last = new PaginationButton('last'), divider(),
      this.btn_input = new PaginationInput(page, total), divider(),
      this.page_size = new PageSizeDropdown(defaultPageSize, pageSizeList), divider(),
      this.btn_next = new PaginationButton('next'), divider(),
      this.btn_end = new PaginationButton('end'), divider(),
      this.btn_print = new PrintDropdown('print_gather'), divider(),
      this.btn_export = new ExportDropdown('export', exportDisabled), divider(),
      this.rp_slider = new PrintQualitySlider('slider'),
    ];
    this.updateTotalRecord(count);
    this.btn_input.input.on('blur', (event) => {
      let value = event.target.value;
      if (value > 1) {
        this.btn_first.btn.el.disabled = false;
        this.btn_last.btn.el.disabled = false;
      }
      const s = data.settings;
      let getPageResult = s.getPageResult;
      const totalRecord = s.total;
      const pageSize = s.pageSize === undefined ? 10 : s.pageSize;
      if (Number(value) > totalRecord) value = totalRecord;
      this.btn_input.input.el.value = value;
      data.settings.page = Number(value);
      if (!getPageResult || typeof getPageResult !== 'function') {
        getPageResult = function() {};
      }
      getPageResult(value, pageSize, 'input');
    });
    this.btn_input.input.on('keydown', (event) => {
      if (event.keyCode === 13) event.target.blur();
    });
    if (page === 1) {
      this.btn_first.btn.el.disabled = true;
      this.btn_last.btn.el.disabled = true;
    }
    if (page >= total) {
      this.btn_next.btn.el.disabled = true;
      this.btn_end.btn.el.disabled = true;
    }
    for (const item of this.items) {
      this.btns.child(item.el);
      if (item.tag !== 'input') {
        item.change = (...args) => this.change(...args);
      }
    }
    this.el.child(this.btns);
    if (isHide) this.el.hide();
  }

  addBackPreviousButton() {
    this.previous_btn = new PaginationButton('back_previous');
    this.previous_btn.change = (...args) => this.change(...args);
    const back = h('div').css('margin-left', 'auto').css('width', '100px').css('margin-right', '20px');
    back.child(this.previous_btn.el);
    this.el.child(back);
  }

  trigger(name) { this[`${name}El`].click(); }
  addClass(name) { this.el.addClass(name); }
  addStyle(name, value) { this.el.css(name, value); }
  setRealPageSize(size) { if (size) this.page_size.setRealPageSize(size); }
  setPrintDefinition(value) { this.rp_slider.handleChange(value); }
  setAvailableButton(show, btnList) {
    if (show == 0) {
      this.el.hide();
    } else if (btnList && btnList.length > 0) {
      for (let n = 1; n <= 9; n++) {
        if (btnList.indexOf(n) < 0) {
          const i = 2 * (n - 1);
          const item = this.items[i];
          if (item) {
            if (item.el.hide) item.el.hide();
            else item.el.style.display = 'none';
          }
          if (i > 0) {
            const previous = this.items[i - 1];
            if (previous) previous.hide();
          }
        }
      }
    }
  }
  reset() {
    if (!this.isHide) {
      const rpbar = this.data.rpbar;
      if (rpbar) {
        this.setAvailableButton(rpbar.show, rpbar.btnList);
        const pageSizeList = this.data.settings.pageSizeList;
        const defaultPageSize = this.data.getDefaultPageSize();
        this.page_size.resetOptions(defaultPageSize, pageSizeList);
        this.setRealPageSize(this.data.getCurrentPageSize());
      }
    }
  }
  updateTotalRecord(total) { this.btn_input.updateTotalRecord(total); }
  getPageNo() { return this.btn_input.getPageNo(); }
}
