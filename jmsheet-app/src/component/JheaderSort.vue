<script>
/** 表头自定义排序控件的 Vue 2 单文件组件。 */
let handling = false;
const dataSource = {
  default: { msg: '点击升序', order: 'asc' },
  asc: { msg: '点击降序', order: 'desc' },
  desc: { msg: '取消排序', order: 'default' },
};

export default {
  name: 'JheaderSort',
  _scopeId: 'data-v-977f4c42',
  props: {
    customTableTitleSorts: {
      type: Object,
      default() { return { enabled: false, dbCode: '', field: '', order: 'default' }; },
    },
    ri: { type: Number, default: 0 },
    ci: { type: Number, default: 0 },
  },
  data() { return { dataSource }; },
  computed: { curOrder() { return this.customTableTitleSorts.order; } },
  methods: {
    /** 点击时按默认→升序→降序→取消循环，通知父级新的排序配置。 */
    handleClick() {
      if (!handling) {
        handling = true;
        setTimeout(() => { handling = false; }, 400);
        const data = { ...this.customTableTitleSorts, order: this.dataSource[this.curOrder].order };
        this.$emit('customTableTitleSorts', { ri: this.ri, ci: this.ci, data });
      }
    },
    /** 返回当前顺序对应的中文提示。 */
    getMsg() { return this.dataSource[this.curOrder].msg; },
  },
  /**
   * 渲染带提示气泡、排序图标与点击监听器的表头控件。
   *
   * @param {Function} createElement Vue 2 虚拟节点创建函数。
   * @returns {object} 根节点为 `JheaderSort-wrap` 的虚拟 DOM。
   */
  render(createElement) {
    const viewModel = this;
    const createNode = createElement;
    return createNode('div', { staticClass: 'JheaderSort-wrap' }, [
      createNode('Tooltip', {
        attrs: { placement: 'top', content: viewModel.getMsg(viewModel.curOrder) },
      }, [createNode('div', {
        staticClass: 'content',
        on: { click: viewModel.handleClick },
      }, [createNode('span', {
        staticClass: 'icon',
        class: [viewModel.curOrder],
      }, [
        createNode('SvgIcon', { attrs: { name: 'sort-up' } }),
        viewModel._v(' '),
        createNode('SvgIcon', { attrs: { name: 'sort-down' } }),
      ], 1)]),
    ]),
  ]);
  },
};
</script>

<style>
.ivu-tooltip[data-v-977f4c42] {
    display: block;
    height: 100%
}.ivu-tooltip[data-v-977f4c42] .ivu-tooltip-rel {
    height: 100%;
    width: 100%
}.content[data-v-977f4c42] {
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%
}.icon[data-v-977f4c42] {
    color: rgba(51,51,51,.29);
    display: flex;
    flex-direction: column;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%)
}.icon.asc .sheet-svg-icon[data-v-977f4c42]:first-child,.icon.desc .sheet-svg-icon[data-v-977f4c42]:last-child {
    color: #1890ff
}.icon .sheet-svg-icon[data-v-977f4c42] {
    height: 10px;
    width: 10px
}.icon .sheet-svg-icon[data-v-977f4c42]:first-child {
    margin-bottom: 1px
}
</style>
