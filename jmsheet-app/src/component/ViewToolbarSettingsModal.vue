<script>
/**
 * 预览工具条设置弹窗的 Vue 2 单文件组件。
 *
 * 设计器从当前在线填表工具条读取按钮配置；用户可显示/隐藏工具条、恢复默认、清空或逐项切换按钮，
 * 点击确定时把选择结果写回工作表数据。组件保留旧构建的显式作用域，原样沿用 `xs.data` 宿主契约。
 * 模板在若干相邻控件间显式保留 U+0020 空格文本节点，使 DOM 与旧编译产物一致。
 */
/** 恢复默认时选中的 12 个工具条按钮键，顺序与原列表一致。 */
const defaultSelected = ['save', 'subTable_add', 'verify', 'subTable_del', 'print', 'close', 'first', 'prev', 'next', 'paging', 'total', 'last'];
/** 工具条设置弹窗展示的全部按钮键及中文名称。 */
const allButtons = [
  { key: 'save', text: '保存/编辑' }, { key: 'subTable_add', text: '新增' }, { key: 'verify', text: '校验' },
  { key: 'subTable_del', text: '删除' }, { key: 'print', text: '打印' }, { key: 'close', text: '关闭' },
  { key: 'first', text: '首页' }, { key: 'prev', text: '上一页' }, { key: 'next', text: '下一页' },
  { key: 'paging', text: '分页显示数' }, { key: 'total', text: '当前页/总页数' }, { key: 'last', text: '尾页' },
];

export default {
  name: 'viewToolbarSettingsModal',
  _scopeId: 'data-v-633840da',
  /** @returns {object} 弹窗显示状态、工具条开关及已选/全部按钮的独立副本。 */
  data() {
    return { show: true, showToolbar: true, defaultSelected: [...defaultSelected], selected: [], all: allButtons.map(item => ({ ...item })) };
  },
  watch: {
    /**
     * 监听弹窗显示值；只有值严格等于数字 0 时才延迟 300 毫秒通知父宿主关闭。
     * @returns {void}
     */
    show() {
      if (this.show === 0) setTimeout(() => this.$emit('close'), 300);
    },
  },
  /**
   * 从当前工作表填表工具条读取按钮列表和显示状态，并复制数组以隔离宿主配置。
   * @returns {void}
   */
  created() {
    const host = xs;
    void host.sheet;
    const data = host.data;
    this.selected = [...data.fillFormToolbar.btnList];
    this.showToolbar = data.fillFormToolbar.show;
  },
  methods: {
    /**
     * 把显示开关和当前已选按钮复制回宿主并关闭弹窗。
     * @returns {void}
     */
    handleOk() {
      xs.data.fillFormToolbar = { show: this.showToolbar, btnList: [...this.selected] };
      this.show = false;
    },
    /**
     * 取消当前弹窗操作；旧契约不对宿主数据做回滚。
     * @returns {void}
     */
    handleCancel() {},
    /**
     * 清空已选工具条按钮。
     * @returns {void}
     */
    handClear() { this.selected = []; },
    /**
     * 切换某个按钮的选中状态并保留原有选中日志。
     * @param {{key: string, text: string}} item 工具条按钮配置。
     * @returns {void}
     */
    handleClick(item) {
      const index = this.selected.findIndex(key => item.key == key);
      if (index == -1) this.selected.push(item.key);
      else this.selected.splice(index, 1);
      console.log(this.selected, item);
    },
    /**
     * 把已选工具条按钮恢复为默认列表的副本。
     * @returns {void}
     */
    handleRecover() { this.selected = [...this.defaultSelected]; },
  },
};
</script>

<template>
  <div>
    <Modal v-model="show" :with="650" title="预览工具条设置" @on-ok="handleOk" @on-cancel="handleCancel">
      <div class="content">
        <div class="operation">
          <Checkbox v-model="showToolbar">显示工具栏</Checkbox>{{ ' ' }}<Button size="small" @click="handleRecover">恢复默认</Button>
        </div>{{ ' ' }}<div class="selectedArea">
          <ul></ul>{{ ' ' }}<Button size="small" @click="handClear">清空</Button>
        </div>{{ ' ' }}<ul class="chooseArea">
          <li v-for="(item, index) in all" :key="index" :class="{ selected: selected.includes(item.key) }" @click="handleClick(item, index)">
            <SvgIcon class="success" name="success"></SvgIcon>{{ ' ' }}<SvgIcon :name="item.key"></SvgIcon>
            <span>{{ item.text }}</span>
          </li>
        </ul>
      </div>
    </Modal>
  </div>
</template>

<style>
.operation[data-v-633840da] {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px
}.selectedArea[data-v-633840da] {
    background-color: #e4e5e6;
    display: flex;
    margin-bottom: 8px;
    padding: 4px
}.selectedArea ul[data-v-633840da] {
    flex: 1
}.chooseArea[data-v-633840da] {
    border: 1px solid #ddd;
    display: flex;
    flex-wrap: wrap
}.chooseArea li[data-v-633840da] {
    align-items: center;
    border: 1px solid #ddd;
    border-left: 0;
    border-top: 0;
    cursor: pointer;
    display: flex;
    height: 36px;
    justify-content: left;
    list-style: none;
    padding-left: 4px;
    width: 33.333%
}.chooseArea li.selected .success[data-v-633840da] {
    filter: grayscale(0)
}.chooseArea li .success[data-v-633840da] {
    filter: grayscale(1);
    margin-right: 4px
}.chooseArea li span[data-v-633840da] {
    padding-left: 4px
}
</style>