const defaultSelected = ['save','subTable_add','verify','subTable_del','print','close','first','prev','next','paging','total','last'];
const all = [
  { key: 'save', text: '保存/编辑' }, { key: 'subTable_add', text: '新增' }, { key: 'verify', text: '校验' },
  { key: 'subTable_del', text: '删除' }, { key: 'print', text: '打印' }, { key: 'close', text: '关闭' },
  { key: 'first', text: '首页' }, { key: 'prev', text: '上一页' }, { key: 'next', text: '下一页' },
  { key: 'paging', text: '分页显示数' }, { key: 'total', text: '当前页/总页数' }, { key: 'last', text: '尾页' },
];
export default {
  name: 'viewToolbarSettingsModal',
  data() { return { show: true, showToolbar: true, defaultSelected: [...defaultSelected], selected: [], all: all.map(item => ({ ...item })) }; },
  watch: {
    show() {
      if (this.show === 0) setTimeout(() => this.$emit('close'), 300);
    },
  },
  created() {
    const t = xs;
    void t.sheet;
    const e = t.data;
    this.selected = [...e.fillFormToolbar.btnList];
    this.showToolbar = e.fillFormToolbar.show;
  },
  methods: {
    handleOk() { xs.data.fillFormToolbar = { show: this.showToolbar, btnList: [...this.selected] }; this.show = false; },
    handleCancel() {},
    handClear() { this.selected = []; },
    handleClick(item) {
      const index = this.selected.findIndex(key => item.key == key);
      if (index == -1) this.selected.push(item.key); else this.selected.splice(index, 1);
      console.log(this.selected, item);
    },
    handleRecover() { this.selected = [...this.defaultSelected]; },
  },
};
