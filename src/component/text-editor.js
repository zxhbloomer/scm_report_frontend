import { expr2xy, xy2expr } from '../core/alphabet.js';

const nativeIsNaN = Number.isNaN;
let current = {};
let currentCell = null;

function render() {
  const vm = this;
  const h = vm.$createElement;
  const c = vm._self._c || h;
  return c('div', { staticClass: 'TextEditor-wrap' }, [
    c('input', {
      directives: [{ name: 'model', rawName: 'v-model', value: vm.val, expression: 'val' }],
      ref: 'inputRef',
      staticClass: 'bar-label',
      domProps: { value: vm.val },
      on: {
        keydown(event) {
          return !event.type.indexOf('key') && vm._k(event.keyCode, 'enter', 13, event.key, 'Enter') ? null : vm.handleInputKeyDown.apply(null, arguments);
        },
        focus: vm.handleInputFocus,
        input(event) {
          if (!event.target.composing) vm.val = event.target.value;
        },
      },
    }),
    vm._v(' '),
    c('textarea', {
      directives: [{ name: 'model', rawName: 'v-model', value: vm.textareaValue, expression: 'textareaValue' }],
      ref: 'textareaRef',
      domProps: { value: vm.textareaValue },
      on: {
        keydown: vm.handleTextareaKeyDown,
        input(event) {
          if (!event.target.composing) vm.textareaValue = event.target.value;
        },
      },
    }, [vm._v(vm._s(vm.textareaValue))]),
  ]);
}

const TextEditor = {
  name: 'TextEditor',
  render,
  staticRenderFns: [],
  _compiled: true,
  _scopeId: 'data-v-3f87c67a',
  data() { return { val: '', textareaValue: '' }; },
  created() { this.sheet = xs.sheet; },
  methods: {
    handleInputFocus() { this.$refs.inputRef.select(); },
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
    handleInput(value) {
      this.textareaValue = value;
      this.sheet.fillFormDesign?.updateCurrentDefaultValue();
    },
    reloadValue() {
      if (current.ri != null && current.ci != null) this.handleHitTarget(current.ri, current.ci);
    },
  },
};

export default TextEditor;
