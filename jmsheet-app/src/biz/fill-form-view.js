/**
 * 在线填报表单的查看态宿主。
 *
 * 负责把已编译的 Vue 填报表单挂到页面上，在查看态维护当前激活控件、
 * 坐标样式和回写值；单元格转换与汇总沿用旧版可观察契约。
 */
import * as fillFormHelpers from '../jmsheet/module-160.js';
import * as viewModule from '../jmsheet/module-318.js';
import * as eventBus from '../jmsheet/module-58.js';
import * as dateHelpers from '../jmsheet/module-12.js';
import dayjs from '../jmsheet/module-156.js';
import debounce from '../jmsheet/module-21.js';
import find from '../jmsheet/module-34.js';

export default class FillFormView {
  /**
   * 创建查看态根节点，挂载填报表单并建立工作表与 Vue 实例之间的反向引用。
   * @param {object} options 宿主参数。
   * @param {object} options.data 工作表数据模型。
   * @param {object} options.sheet 工作表外观及渲染协调器。
   */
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

  /**
   * 按行列找到当前展开配置项。
   *
   * 保留旧版 lodash 接收者 getter 的调用形式以兼容现有表单插件，不在这里吞掉异常。
   * @param {object} position 单元格零基坐标。
   * @param {number} position.ri 行索引。
   * @param {number} position.ci 列索引。
   * @returns {object|undefined} 命中的组件配置。
   */
  getItemConfig({ ri, ci }) {
    const getter = this.vmViewInstance.getFlatPageConfig;
    return find(getter).call(getter, (item) => item.ci == ci && item.ri == ri);
  }

  /**
   * 把保存的页面 JSON 交给填报表单插件恢复。
   * @param {*} json 页面 JSON 或页面数据。
   * @returns {*} 旧插件的返回结果。
   */
  setPageJson(json) { return fillFormHelpers.c.call(this, json); }

  /**
   * 为单个填报表单控件生成 Vue 监听器。
   * @param {object} item 控件配置。
   * @returns {object} 可直接展开到 Vue 配置的 customChange、on-change、on-blur 回调。
   */
  componentEvents(item) {
    const view = this;
    return {
      /** 同步业务自定义变更到单元格。 */
      customChange({ originValue, value }) { view.setCellText({ originValue, value, item }); },
      /** 仅日期时间和颜色控件在变更时立即写回，其余控件等待失焦或自定义事件。 */
      'on-change'(value) {
        console.log('change事件：', value, item);
        if (['DatePicker-date', 'DatePicker-time', 'TimePicker', 'ColorPicker'].includes(item.componentFlag)) {
          view.setCellText({ originValue: value, value, item });
        }
      },
      /** 文本类控件失焦回写；查看态关闭弹层并清空当前激活项。 */
      'on-blur'(event) {
        console.log('blur事件：', event, item);
        if (['input-text', 'input-textarea', 'JMoney', 'InputNumber'].includes(item.componentFlag)) {
          view.setCellText({ originValue: event.target.value, value: event.target.value, item });
        }
        if (view.viewMode) { view.activeItem = null; view.closeCompoent(item); }
      },
    };
  }

  /**
   * 把控件值写入工作表单元格；图片控件额外切到 fillForm-img 显示模式。
   * @param {object} payload 写回参数。
   * @param {*} payload.value 新值；数字按旧版转为字符串。
   * @param {object} payload.item 当前控件配置，提供 ri、ci 和 componentFlag。
   * @returns {void}
   */
  setCellText({ value, item }) {
    if (typeof value === 'number') value = value.toString();
    this.data.setCellText(item.ri, item.ci, value);
    if (item.componentFlag === 'JUploadImage') this.data.rows._[item.ri].cells[item.ci].display = 'fillForm-img';
  }

  /**
   * 处理页面按下事件：超过 500 毫秒后关闭当前弹层，或收起所有已展开项。
   * @returns {void}
   */
  handlePageMousedown() {
    const item = this.activeItem;
    if (this.viewMode && item && +new Date() - item.componentShowTimestamp > 500) {
      if (item.show) this.closeCompoent(item);
      else this.vmViewInstance.getFlatPageConfig().filter((entry) => entry.show).forEach((entry) => this.closeCompoent(entry));
    }
  }

  /**
   * 关闭并回收控件；方法名保留旧有的 Compoent 拼写作为公开契约。
   * @param {object} item 待关闭的控件配置。
   * @returns {void}
   */
  closeCompoent(item) {
    if (this.viewMode) {
      this.transformValue(item);
      const { ri, ci, value, dictValue } = item;
      item.show = false;
      this.data.setCellText(ri, ci, dictValue || value);
      this.sheet.renderTable();
    }
  }

  /**
   * 按控件类型转换展示值：日期格式化，选项控件查字典标签。
   * @param {object} item 可原地更新的控件配置。
   * @returns {void}
   */
  transformValue(item) {
    if (!this.viewMode) return;
    if (item.component === 'DatePicker') {
      if (dateHelpers.o(item.value, 'Date') && item.props.format) item.value = dayjs(item.value).format(item.props.format.toLocaleUpperCase());
    } else if (['JRadio', 'JSelect', 'JCheckbox'].includes(item.component) && item.props.options?.length) {
      item.dictValue = item.props.options.find((option) => option.value == item.value).label;
    }
  }

  /**
   * 渲染单元格前转换展示文本，并在查看态恢复下拉、单选的当前值。
   * @param {object} payload 渲染上下文。
   * @param {object} payload.cell 原始单元格数据。
   * @param {*} payload.cellText 待渲染文本。
   * @param {number} payload.ri 行索引。
   * @param {number} payload.ci 列索引。
   * @returns {*} 转换后的文本，其他文本原样返回。
   */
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

  /**
   * 计算单元格在宿主视口中的位置。
   * @param {object} cell 坐标。
   * @param {number} cell.rIndex 行索引。
   * @param {number} cell.cIndex 列索引。
   * @returns {object} 旧插件返回的 boxLeft、boxTop、boxWidth、boxHeight 等布局信息。
   */
  getCellLocation({ rIndex, cIndex }) { return fillFormHelpers.b.call(this, { rIndex, cIndex }); }

  /**
   * 打开指定单元格的查看态控件，按视口坐标设置弹层位置。
   * @param {object} position 单元格位置。
   * @param {number} position.ri 行索引。
   * @param {number} position.ci 列索引。
   * @returns {void}
   */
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

  /**
   * 滚动页面时按滚动偏移重定位所有表单弹层。
   *
   * 保留旧条件：只有 viewMode 为零时更新，其余状态直接返回。
   * @returns {void}
   */
  handlePageScroll() {
    if (this.viewMode || this.viewMode !== 0) return;
    this.vmViewInstance.getFlatPageConfig().forEach((item) => {
      const data = this.sheet.data;
      const { x, y } = data.scroll;
      const rect = data.cellRect(item.ri, item.ci);
      item.boxStyle = { ...item.boxStyle, top: `${rect.top - y + 2}px`, left: `${rect.left - x + 2}px` };
    });
  }

  /**
   * 汇总所有已绑定字段的填报表单值。
   * @returns {object|null} 字段到值的映射；没有填报控件时为 null。
   */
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

  /**
   * 通知分页插件更新总记录数。
   *
   * 旧版只调用 debounce 创建包装器而未执行，此处在不改变该契约的前提下保留调用。
   * @param {number} total 总记录数。
   * @returns {void}
   */
  updateTotalRecord(total) { debounce(() => { eventBus.a.emit('pagination:updateTotalRecord', total); }, 100); }
}
