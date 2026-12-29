/**
 * 在线填报表单的设计态宿主。
 *
 * 挂载属性面板、报表设计区与组件面板，维护当前设计单元格、表单元数据及
 * 面板间事件。旧编译 Vue 选项仍经兼容边界导入，直到 Phase 6 完成组件配对。
 */
import objectSpread from '../helpers/object-spread.js';
import { expr2xy } from '../core/alphabet.js';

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
/**
 * 保存设计态宿主依赖并订阅配置变更事件。
 * @param {object} options 宿主参数。
 * @param {object} options.data 工作表数据模型。
 * @param {object} options.sheet 工作表外观及渲染协调器。
 */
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

/**
 * 挂载属性、设计视图和可选组件面板，并把子实例共享给数据模型。
 * 保留旧日志、挂载失败边界及已有组件面板时再挂载的分支。
 * @returns {void}
 */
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

/**
 * 把设计单元格坐标转换为视口盒模型位置。
 * @param {object} cell 坐标对象。
 * @param {number} cell.rIndex 行索引。
 * @param {number} cell.cIndex 列索引。
 * @returns {object} 旧表单元数据提供的盒模型位置。
 */
  getCellLocation(cell) {
    return legacyFormState.b.call(this, { rIndex: cell.rIndex, cIndex: cell.cIndex });
  }

/**
 * 把页面数据同步到表单设计区。
 * @param {*} value 页面 JSON 或行数据。
 * @returns {void}
 */
  setPageJson(value) {
    legacyFormState.c.call(this, value);
  }

/**
 * 生成设计态控件的变更、失焦回调；此处主要记录日志并沿用旧关闭逻辑。
 * @param {object} component 控件配置。
 * @returns {object} Vue 事件监听器映射。
 */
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

/**
 * 从拖拽释放点找到设计单元格并延迟广播数据库字段绑定。
 * 非填报表单组件沿用旧提示；不修改单元格。
 * @param {MouseEvent} event 包含相对坐标的释放事件。
 * @param {string} table 数据库表名。
 * @param {string} field 数据库字段名。
 * @returns {void}
 */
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

/**
 * 用当前行数据重新加载表单设计区。
 * @returns {void}
 */
  reload() {
    this.setPageJson(this.data.rows.getData());
  }

/**
 * 选中单元格并把对应填报表单配置广播给属性面板。
 * @param {object} targetCell 单元格；为空时按坐标从工作表读取。
 * @param {number} ri 行索引。
 * @param {number} ci 列索引。
 * @returns {void}
 */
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

/**
 * 更新属性面板当前配置的默认值并触发对象替换以刷新视图。
 * @param {*} value 新默认值；无选中项或无面板配置时不处理。
 * @returns {void}
 */
  updateCurrentDefaultValue(value) {
    if (this.selectedCell && this.vmAttrPanel != null && this.vmAttrPanel.configData) {
      this.vmAttrPanel.configData.defaultValue = value;
      this.vmAttrPanel.configData = objectSpread({}, this.vmAttrPanel.configData);
    }
  }

/**
 * 更新指定单元格的默认值；当前选中单元格广播配置，其他单元格重载表单。
 * @param {object} payload 更新参数。
 * @param {number} payload.ri 行索引。
 * @param {number} payload.ci 列索引。
 * @param {string|null|undefined} payload.text 新默认文本；空值忽略。
 * @returns {void}
 */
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

/**
 * 删除填报表单组件及其必填关联标记，并在下一轮事件循环刷新设计数据。
 * @param {object} payload 组件位置。
 * @param {object} [payload.cell] 目标单元格。
 * @param {number} payload.ri 行索引。
 * @param {number} payload.ci 列索引。
 * @returns {void}
 */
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

/**
 * 同步当前选中单元格的文本。
 * @param {string} text 新文本。
 * @returns {void}
 */
  setSelectCellText(text) {
    this.selectedCell.text = text;
  }

/**
 * 根据 Excel 地址设置必填星号，迁移旧关联位置并通知属性面板。
 * 保留旧代码的行列索引与越界提示分支。
 * @param {object} config 表单控件配置，成功后写入 requiredRelevanceCell。
 * @param {string} expr 单元格地址，例如 A1。
 * @returns {void}
 */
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

/**
 * 接收属性面板配置变化，写入选中或最近点击单元格并重新渲染表单。
 * 仅带 componentFlag 的配置参与写入。
 * @param {object} config 最新控件配置。
 * @returns {void}
 */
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

/**
 * 按工作表滚动偏移更新设计视图所有控件的视口位置。
 * @returns {void}
 */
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

/**
 * 设置设计视图容器的绝对位置与尺寸；方法名保留旧有 Rize 拼写。
 * @param {object} bounds 新边界。
 * @param {number} bounds.top 顶部坐标（像素）。
 * @param {number} bounds.left 左侧坐标（像素）。
 * @param {number} bounds.width 宽度（像素）。
 * @param {number} bounds.height 高度（像素）。
 * @returns {void}
 */
  setViewAreaRize({ top, left, width, height }) {
    this.viewRootNode.style = `top:${top}px;left:${left}px;width:${width}px;height:${height}px;`;
  }
}

export default FillFormDesign;