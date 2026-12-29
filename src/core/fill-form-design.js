// Native port of decompiled FillFormDesign (module-614), preserving the fork's design-panel wiring.
// Legacy form state, Vue option components and host globals remain transitional boundaries.
import objectSpread from '../helpers/object-spread.js';
import { expr2xy } from './alphabet.js';

const legacyFormState = require('../jmsheet/module-160.js');
const processShim = require('../jmsheet/module-1330.js');
const componentBus = require('../jmsheet/module-58.js').a;
const AttributePanel = require('../jmsheet/module-622.js');
const DesignViewArea = require('../jmsheet/module-318.js');
const ComponentArea = require('../jmsheet/module-623.js');

function legacyForEach(collection, callback) {
  if (collection == null) return collection;
  const length = collection.length;
  if (typeof length === 'number' && length >= 0 && length % 1 === 0 && length <= 4294967295) {
    for (let index = 0; index < length; index += 1) {
      if (callback(collection[index], index, collection) === false) break;
    }
  } else {
    for (const key of Object.keys(Object(collection))) {
      if (callback(collection[key], key, collection) === false) break;
    }
  }
  return collection;
}

export class FillFormDesign {
  constructor({ data, sheet }) {
    this.data = data;
    this.sheet = sheet;
    this.selectedCell = null;
    this.selectedLos = { ri: 0, ci: 0 };
    Object(legacyFormState.a)();
    this.createAttrPanelApp();
    componentBus.on('onConfigDataChange', (value) => {
      this.configDataChange(value);
    });
  }

  createAttrPanelApp() {
    let wrapper;
    console.log('process.env:', processShim);
    const attrPanel = new Vue({
      render(createElement) {
        return createElement(AttributePanel.a);
      },
    }).$mount('#design-attr-panel');
    this.vmAttrPanel = attrPanel.$children[0];
    this.data.vmAttrPanel = attrPanel.$children[0];
    const viewRoot = document.createElement('div');
    viewRoot.id = 'fillFormDesign-view-app';
    viewRoot.innerHTML = "<div id='design-view-area'></div>";
    ((wrapper = document.querySelector('#jm-sheet-wrapper .jm-sheet-sheet')) !== null && wrapper !== undefined ? wrapper : document.body).appendChild(viewRoot);
    const viewApp = new Vue({
      render(createElement) {
        return createElement(DesignViewArea.a);
      },
    }).$mount('#design-view-area');
    this.vmDesignViewArea = viewApp.$children[0];
    this.data.vmDesignViewArea = viewApp.$children[0];
    this.viewRootNode = viewRoot;
    this.vmDesignViewArea.mode = 'design';
    if (document.querySelector('#design-componentPanel-area')) {
      const componentApp = new Vue({
        render(createElement) {
          return createElement(ComponentArea.a);
        },
      }).$mount('#design-componentPanel-area');
      this.vmComponentArea = componentApp.$children[0];
      this.data.vmComponentArea = componentApp.$children[0];
    }
  }

  getCellLocation(cell) {
    return legacyFormState.b.call(this, { rIndex: cell.rIndex, cIndex: cell.cIndex });
  }

  setPageJson(value) {
    legacyFormState.c.call(this, value);
  }

  componentEvents(component) {
    const owner = this;
    return {
      'on-change': function handleChange(event) {
        console.log('change事件：', event, component);
      },
      'on-blur': function handleBlur(event) {
        console.log('blur事件：', event, component);
        if (owner.viewMode) {
          owner.activeItem = null;
          owner.closeCompoent(component);
        }
      },
    };
  }

  setDataSet(event, table, field) {
    const rect = this.data.getCellRectByXY(event.offsetX, event.offsetY);
    const cell = this.data.getCell(rect.ri, rect.ci);
    if (cell !== null && cell.fillForm) {
      this.sheet.fillFormDesign.clickCell({ cell, ri: rect.ri, ci: rect.ci });
      setTimeout(() => {
        componentBus.emit('bindDb-drop', { dbTable: table, dbField: field });
      }, 100);
    } else {
      vm.$Message.warning({ content: '当前单元格不存在组件，不能绑定数据库字段~' });
    }
  }

  reload() {
    this.setPageJson(this.data.rows.getData());
  }

  clickCell({ cell, ri, ci }) {
    let targetCell = cell;
    if (targetCell == null) targetCell = xs.data.getCell(ri, ci);
    console.log('fillFormDesign 点击-》cell:', targetCell);
    this.selectedLos = { ri, ci };
    if (targetCell) {
      if (targetCell.fillForm) {
        if (targetCell.text != null && typeof targetCell.text === 'string' && targetCell.text.trim() !== '') {
          targetCell.fillForm.defaultValue = targetCell.text;
        }
        componentBus.emit('setConfigData', targetCell.fillForm);
      } else {
        componentBus.emit('setConfigData', null);
      }
      this.selectedCell = targetCell;
    } else {
      componentBus.emit('setConfigData', null);
      this.selectedCell = null;
    }
  }

  updateCurrentDefaultValue(value) {
    if (this.selectedCell && this.vmAttrPanel != null && this.vmAttrPanel.configData) {
      this.vmAttrPanel.configData.defaultValue = value;
      this.vmAttrPanel.configData = objectSpread({}, this.vmAttrPanel.configData);
    }
  }

  updateDefaultVal({ ri, ci, text }) {
    if (text != null) {
      const cell = xs.data.rows.getCell(ri, ci);
      if (cell != null && cell.fillForm) {
        cell.fillForm.defaultValue = text;
        if (this.selectedLos.ri == ri && this.selectedLos.ci == ci) {
          componentBus.emit('setConfigData', cell.fillForm);
        } else if (cell.fillForm.defaultValue != null) {
          this.reload();
        }
      }
    }
  }

  delComponent({ cell, ri, ci }) {
    const form = cell == null ? undefined : cell.fillForm;
    if (form) {
      if (Array.isArray(form.requiredRelevanceCell)) {
        const related = form.requiredRelevanceCell[0];
        const relatedCol = form.requiredRelevanceCell[1];
        const relatedCell = this.data.getCell(related, relatedCol);
        if (relatedCell) delete relatedCell.fillFormLabel;
      }
      delete cell.fillForm;
      setTimeout(() => {
        this.setPageJson(this.data.rows.getData());
        this.clickCell({ cell, ri, ci });
      }, 0);
    }
  }

  setSelectCellText(text) {
    this.selectedCell.text = text;
  }

  setCellStar(config, expr) {
    const position = expr2xy(expr.toLocaleUpperCase());
    const row = position[0];
    const col = position[1];
    if (!Number.isNaN(row) && !Number.isNaN(col)) {
      const rows = this.data.rows.getData();
      const cols = this.data.cols.getData();
      if (col >= rows.len) {
        this.vmAttrPanel.$Message.warning({ content: '超过最大行数，请输入正确的位置~' });
        return;
      }
      if (row >= cols.len) {
        this.vmAttrPanel.$Message.warning({ content: '超过最大列数，请输入正确的位置~' });
        return;
      }
      if (rows[col]) {
        if (rows[col].cells) {
          if (!rows[col].cells[row]) rows[col].cells[row] = {};
        } else {
          rows[col] = { cells: { [row]: {} } };
        }
      } else {
        rows[col] = { cells: { [row]: {} } };
      }
      if (Array.isArray(config.requiredRelevanceCell)) {
        const relatedRow = config.requiredRelevanceCell[0];
        const relatedCol = config.requiredRelevanceCell[1];
        const relatedCell = this.data.getCell(relatedRow, relatedCol);
        if (relatedCell) delete relatedCell.fillFormLabel;
      }
      const target = rows[col].cells[row];
      target.fillFormLabel = '*';
      if (target != null && target.text) this.vmAttrPanel.configData.labelText = target.text;
      this.data.rows.setData(rows);
      config.requiredRelevanceCell = [col, row];
      this.sheet.renderTable();
    }
  }

  configDataChange(config) {
    if (config.componentFlag) {
      if (this.selectedCell) {
        this.selectedCell.fillForm = config;
        this.setPageJson(this.data.rows.getData());
      } else if (this.selectedLos) {
        const rows = this.data.rows.getData();
        const row = this.selectedLos.ri;
        const col = this.selectedLos.ci;
        if (rows[row]) {
          if (rows[row].cells) {
            if (!rows[row].cells[col]) rows[row].cells[col] = {};
          } else {
            rows[row] = { cells: { [col]: {} } };
          }
        } else {
          rows[row] = { cells: { [col]: {} } };
        }
        rows[row].cells[col].fillForm = config;
        this.data.rows.setData(rows);
        this.setPageJson(this.data.rows.getData());
      }
      this.sheet.renderTable();
    }
  }

  handlePageScroll() {
    const pages = this.vmDesignViewArea.getFlatPageConfig();
    legacyForEach(pages, (page) => {
      const sheetData = this.sheet.data;
      const scroll = sheetData.scroll;
      const scrollX = scroll.x;
      const scrollY = scroll.y;
      const rect = sheetData.cellRect(page.ri, page.ci);
      const left = rect.left - scrollX + 2;
      const top = rect.top - scrollY + 2;
      page.boxStyle = objectSpread(objectSpread({}, page.boxStyle), {}, { top: `${top}px`, left: `${left}px` });
    });
  }

  setViewAreaRize({ top, left, width, height }) {
    this.viewRootNode.style = `top:${top}px;left:${left}px;width:${width}px;height:${height}px;`;
  }
}

export default FillFormDesign;