import * as fillFormHelpers from '../jmsheet/module-160.js';
import * as viewModule from '../jmsheet/module-318.js';
import * as eventBus from '../jmsheet/module-58.js';
import * as dateHelpers from '../jmsheet/module-12.js';
import dayjs from '../jmsheet/module-156.js';
import debounce from '../jmsheet/module-21.js';
import find from '../jmsheet/module-34.js';

export default class FillFormView {
  constructor({ data, sheet }) {
    const root = document.createElement('div');
    root.id = 'fillFormView-app';
    root.innerHTML = "<div id='content-app'></div>";
    (document.querySelector('#jm-sheet-wrapper') ?? document.body).appendChild(root);
    fillFormHelpers.a();
    this.viewMode = 0;
    const instance = new Vue({ render: (createElement) => createElement(viewModule.a) }).$mount('#content-app');
    data.vmViewInstance = instance.$children[0];
    this.vmViewInstance = instance.$children[0];
    data.vmViewInstance.fillFormView = this;
    this.data = data;
    this.sheet = sheet;
    this.activeItem = null;
  }
  getItemConfig({ ri, ci }) {
    const getter = this.vmViewInstance.getFlatPageConfig;
    return find(getter).call(getter, (item) => item.ci == ci && item.ri == ri);
  }
  setPageJson(json) { return fillFormHelpers.c.call(this, json); }
  componentEvents(item) {
    const view = this;
    return {
      customChange({ originValue, value }) { view.setCellText({ originValue, value, item }); },
      'on-change'(value) {
        console.log('change事件：', value, item);
        if (['DatePicker-date', 'DatePicker-time', 'TimePicker', 'ColorPicker'].includes(item.componentFlag)) {
          view.setCellText({ originValue: value, value, item });
        }
      },
      'on-blur'(event) {
        console.log('blur事件：', event, item);
        if (['input-text', 'input-textarea', 'JMoney', 'InputNumber'].includes(item.componentFlag)) {
          view.setCellText({ originValue: event.target.value, value: event.target.value, item });
        }
        if (view.viewMode) { view.activeItem = null; view.closeCompoent(item); }
      },
    };
  }
  setCellText({ value, item }) {
    if (typeof value === 'number') value = value.toString();
    this.data.setCellText(item.ri, item.ci, value);
    if (item.componentFlag === 'JUploadImage') this.data.rows._[item.ri].cells[item.ci].display = 'fillForm-img';
  }
  handlePageMousedown() {
    const item = this.activeItem;
    if (this.viewMode && item && +new Date() - item.componentShowTimestamp > 500) {
      if (item.show) this.closeCompoent(item);
      else this.vmViewInstance.getFlatPageConfig().filter((entry) => entry.show).forEach((entry) => this.closeCompoent(entry));
    }
  }
  closeCompoent(item) {
    if (this.viewMode) {
      this.transformValue(item);
      const { ri, ci, value, dictValue } = item;
      item.show = false;
      this.data.setCellText(ri, ci, dictValue || value);
      this.sheet.renderTable();
    }
  }
  transformValue(item) {
    if (!this.viewMode) return;
    if (item.component === 'DatePicker') {
      if (dateHelpers.o(item.value, 'Date') && item.props.format) item.value = dayjs(item.value).format(item.props.format.toLocaleUpperCase());
    } else if (['JRadio', 'JSelect', 'JCheckbox'].includes(item.component) && item.props.options?.length) {
      item.dictValue = item.props.options.find((option) => option.value == item.value).label;
    }
  }
  renderCellTransformVal({ cell, cellText, ri, ci }) {
    let text = cellText;
    if (this.viewMode && cell != null && cell.fillForm) {
      const fillForm = cell.fillForm;
      const { value } = fillForm;
      const { component, props } = fillForm;
      if (['JRadio', 'JSelect'].includes(component) && props.options?.length) {
        const config = this.getItemConfig({ ri, ci });
        const dictValue = config?.dictValue;
        fillForm.value = config?.value ?? value;
        if (dictValue != null) text = dictValue;
        else text = props.options.find((option) => option.value == value).label;
      }
    }
    return text;
  }
  getCellLocation({ rIndex, cIndex }) { return fillFormHelpers.b.call(this, { rIndex, cIndex }); }
  renderComponent({ ri, ci }) {
    if (!this.viewMode) return;
    const view = this.sheet.data.vmViewInstance;
    const { boxLeft: left, boxTop: top, boxWidth: width, boxHeight: height } = this.getCellLocation({ rIndex: ri, cIndex: ci });
    const list = view.getFlatPageConfig();
    if (!list.length) return;
    const item = list.find((entry) => entry.ri == ri && entry.ci == ci);
    if (item) {
      if (this.activeItem) this.closeCompoent(this.activeItem);
      item.show = true;
      item.boxStyle = { left: `${left}px`, top: `${top}px`, height: `${height}px`, width: `${width}px` };
      item.componentShowTimestamp = +new Date();
      this.activeItem = item;
    }
  }
  handlePageScroll() {
    if (this.viewMode || this.viewMode !== 0) return;
    this.vmViewInstance.getFlatPageConfig().forEach((item) => {
      const data = this.sheet.data;
      const { x, y } = data.scroll;
      const rect = data.cellRect(item.ri, item.ci);
      item.boxStyle = { ...item.boxStyle, top: `${rect.top - y + 2}px`, left: `${rect.left - x + 2}px` };
    });
  }
  getData() {
    const rows = this.data.rows;
    let result = null;
    rows.each((row, ri) => {
      rows.eachCells(row, (_, cell) => {
        if (cell.fillForm) { const { field, value } = cell.fillForm; result ||= {}; result[field] = value; }
      });
    });
    console.log('reuslt:', result);
    return result;
  }
  updateTotalRecord(total) { debounce(() => { eventBus.a.emit('pagination:updateTotalRecord', total); }, 100); }
}
