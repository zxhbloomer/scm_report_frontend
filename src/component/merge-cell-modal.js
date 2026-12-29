import * as persistence from '../jmsheet/module-84.js';
import * as normalizer from '../jmsheet/module-20.js';

const mergeCellModalOptions = {
  name: 'mergeCellModal',
  data() { return { show: true, mergeCellTip: false }; },
  watch: {
    show() {
      if (this.show == 0) setTimeout(() => { this.$emit('close'); }, 300);
    },
  },
  created() { this.mergeCellTip = !!localStorage.getItem(persistence.i); },
  methods: {
    handleChange(value) { this.mergeCellTip = value; },
    handleOk() {
      if (this.mergeCellTip) localStorage.setItem(persistence.i, 1);
      else localStorage.removeItem(persistence.i);
      const t = xs, e = t.data, n = t.sheet;
      e.merge();
      e.change(e.getData());
      n.renderTable();
    },
    handleCancel() {
      const t = xs, e = t.data, n = t.sheet;
      e.history.undoItems.pop();
      n.toolbar.reset();
    },
  },
};

export default normalizer.a(mergeCellModalOptions, function() {
  var t = this, e = t.$createElement, n = t._self._c || e;
  return n('div', [
    n('Modal', {
      attrs: { title: '提示' },
      on: { 'on-ok': t.handleOk, 'on-cancel': t.handleCancel },
      model: { value: t.show, callback: function(e) { t.show = e; }, expression: 'show' }
    }, [
      n('div', { staticClass: 'content' }, [
        n('p', { staticClass: 'text' }, [t._v('合并单元格将会采用第一个单元格的数据，其他数据将放弃。')]),
        t._v(' '),
        n('p', [n('Checkbox', {
          attrs: { value: t.mergeCellTip },
          on: { 'on-change': t.handleChange }
        }, [t._v('记住此次操作')])], 1)
      ])
    ])
  ], 1);
}, [], false, null, '6442ed98', null).exports;
