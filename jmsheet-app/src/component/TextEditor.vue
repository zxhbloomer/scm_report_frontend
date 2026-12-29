<template>
  <div class="TextEditor-wrap">
    <input
      ref="inputRef"
      v-model="val"
      class="bar-label"
      @keydown.enter="handleInputKeyDown"
      @focus="handleInputFocus"
    >
    <textarea
      ref="textareaRef"
      v-model="textareaValue"
      @keydown="handleTextareaKeyDown"
    ></textarea>
  </div>
</template>

<script>
/**
 * 名称框与编辑栏输入内容的 Vue 2 单文件组件。
 *
 * 组件只保存输入框的坐标表达式和文本，不直接持久化单元格；键盘确认后写入当前工作表，
 * 并兼容公式栏定位、滚动到目标单元格和在线填表设计器的默认值联动。
 */
import { expr2xy, xy2expr } from '../core/alphabet.js';

const nativeIsNaN = Number.isNaN;
let current = {};
let currentCell = null;

export default {
  name: 'TextEditor',
  _scopeId: 'data-v-3f87c67a',
  data() {
    return { val: '', textareaValue: '' };
  },
  created() {
    this.sheet = xs.sheet;
  },
  methods: {
    /** 聚焦名称框时选中已有坐标文本，方便直接覆盖输入。 */
    handleInputFocus() {
      this.$refs.inputRef.select();
    },
    /**
     * 停止编辑栏键盘事件向网格冒泡，并在旧版 20 毫秒延迟后提交输入文本。
     * @param {KeyboardEvent} event 编辑栏 textarea 的键盘事件。
     */
    handleTextareaKeyDown(event) {
      event.stopPropagation();
      setTimeout(() => {
        const text = event.target.value;
        this.textareaValue = text;
        const { ri, ci } = current;
        this.sheet.cellProp(ri, ci, { text, display: currentCell?.display ?? 'text' });
        this.sheet.fillFormDesign?.updateCurrentDefaultValue(text);
      }, 20);
    },
    /**
     * 解析名称框中的单元格地址，校验行列上限后滚动并选中目标，最后让输入框失焦。
     * @param {KeyboardEvent} event 名称框的键盘事件，读取事件发生时输入框中的文本。
     */
    handleInputKeyDown(event) {
      const value = event.target.value.trim();
      if (value) {
        const data = this.sheet.data;
        const [col, row] = expr2xy(value.toLocaleUpperCase());
        if (nativeIsNaN(col) || nativeIsNaN(row)) {
          this.$Message.warning({ content: '请输入合法值~' });
        } else {
          const rows = data.rows.getData();
          const cols = data.cols.getData();
          if (row >= rows.len) {
            this.$Message.warning({ content: '超过最大行数，请输入正确的位置~' });
            return;
          }
          if (col >= cols.len) {
            this.$Message.warning({ content: '超过最大列数，请输入正确的位置~' });
            return;
          }
          this.scrollToTargetCell(row, col);
          setTimeout(() => {
            const selector = this.sheet.selector;
            selector.setEnd(0, 0);
            selector.set(row, col);
            selector.setEnd(row, col);
          }, 0);
          this.val = this.val.toLocaleUpperCase();
        }
        this.$refs.inputRef.blur();
      } else {
        this.$Message.warning({ content: '不能为空~' });
      }
    },
    /**
     * 当目标单元格未完全处于可视区域时，按旧规则调整垂直/水平滚动条。
     * @param {number} row 目标单元格行号。
     * @param {number} col 目标单元格列号。
     */
    scrollToTargetCell(row, col) {
      const sheet = this.sheet;
      const data = sheet.data;
      const rect = data.cellRect(row, col);
      const x = data.scroll.x;
      const y = data.scroll.y;
      const right = rect.left + rect.width;
      const bottom = rect.top + rect.height;
      const table = sheet.getTableOffset();
      if (!(rect.left >= x && rect.top >= y && right <= x + table.width && bottom <= y + table.height)) {
        sheet.verticalScrollbar.move({ top: rect.top - rect.height });
        sheet.horizontalScrollbar.move({ left: rect.left - rect.width });
      }
    },
    /**
     * 将编辑栏同步到当前选中单元格，并记忆最近一次有效坐标供失焦提交使用。
     * @param {number} row 选中单元格行号；-1 表示无有效位置。
     * @param {number} col 选中单元格列号；-1 表示无有效位置。
     */
    handleHitTarget(row, col) {
      if (row !== -1 && col !== -1) {
        const data = this.sheet.data;
        this.val = xy2expr(col, row);
        const cell = data.getCell(row, col);
        this.textareaValue = cell ? cell.text : '';
        current = { ri: row, ci: col };
        currentCell = cell;
      }
    },
    /**
     * 接收外部编辑输入并刷新当前文本，同时通知填报设计器更新默认值。
     * @param {string} value 新的单元格编辑文本。
     */
    handleInput(value) {
      this.textareaValue = value;
      this.sheet.fillFormDesign?.updateCurrentDefaultValue();
    },
    /** 重新读取最近一次有效坐标的单元格内容，用于格式或工具栏操作后刷新编辑栏。 */
    reloadValue() {
      if (current.ri != null && current.ci != null) this.handleHitTarget(current.ri, current.ci);
    },
  },
};
</script>

<style>
/* 原始作用域规则原文迁入；选择器保留显式 data-v-3f87c67a，避免再次 scoped 编译改变优先级。 */
.TextEditor-wrap[data-v-3f87c67a] {
    border: 1px solid #e0e2e4;
    border-bottom: none;
    height: 25px;
    position: relative
}.TextEditor-wrap .bar-label[data-v-3f87c67a] {
    background: #f5f6f7;
    border: 0;
    border-right: 1px solid #e0e2e4;
    box-sizing: border-box;
    color: #777;
    display: inline-block;
    font-size: 12px;
    height: 100%;
    line-height: inherit;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    user-select: none;
    white-space: nowrap;
    width: 50px
}.TextEditor-wrap .bar-label[data-v-3f87c67a]:focus {
    outline: none
}.TextEditor-wrap textarea[data-v-3f87c67a] {
    background: #fff;
    border: none;
    box-sizing: content-box;
    display: block;
    font-size: 14px;
    height: calc(100% - 8px);
    left: 50px;
    line-break: anywhere;
    line-height: 16px;
    outline: none;
    overflow: hidden auto;
    overflow-wrap: break-word;
    padding: 4px 8px;
    position: absolute;
    resize: none;
    text-decoration-skip-ink: none;
    top: 0;
    white-space: pre-wrap;
    width: calc(100% - 66px);
    word-break: break-word
}
</style>
