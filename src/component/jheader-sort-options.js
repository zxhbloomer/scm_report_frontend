let handling = false;
const dataSource = {
  default: { msg: '点击升序', order: 'asc' },
  asc: { msg: '点击降序', order: 'desc' },
  desc: { msg: '取消排序', order: 'default' },
};
export default {
  name: 'JheaderSort',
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
    handleClick() {
      if (!handling) {
        handling = true;
        setTimeout(() => { handling = false; }, 400);
        const data = { ...this.customTableTitleSorts, order: this.dataSource[this.curOrder].order };
        this.$emit('customTableTitleSorts', { ri: this.ri, ci: this.ci, data });
      }
    },
    getMsg() { return this.dataSource[this.curOrder].msg; },
  },
};
