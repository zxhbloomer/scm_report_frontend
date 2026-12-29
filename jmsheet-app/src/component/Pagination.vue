<!--
  @file 报表视图分页控件。
  @description 将旧 module-318.js 内嵌的分页 Vue 选项与编译 render 还原为独立 SFC；
    保留原有 prop、组件标签、事件名、方法拼写及依赖裸全局 xs / getPageResult 的宿主契约。
-->
<template>
  <div class="pagination">
    <i-button
      v-if="btnList.includes('first')"
      size="small"
      :disabled="page <= 1"
      @click="handleFirst"
    >
      首页
    </i-button>
    <i-button
      v-if="btnList.includes('prev')"
      size="small"
      :disabled="page <= 1"
      @click="handlePrev"
    >
      上一页
    </i-button>
    <template v-if="btnList.includes('total')">
      <i-input
        size="small"
        :disabled="maxPage == page && maxPage == 1"
        :value="inputPage"
        @on-change="handleInputChange"
      />
      <span class="text">/{{ maxPage }}（共{{ total }}条）</span>
    </template>
    <Select
      v-if="btnList.includes('paging')"
      size="small"
      :value="currentPageSize"
      @on-change="handleSelectChange"
    >
      <Option v-for="item in pageList" :key="item.value" :value="item.value">
        {{ item.label }}
      </Option>
    </Select>
    <i-button
      v-if="btnList.includes('next')"
      size="small"
      :disabled="page >= maxPage"
      @click="handlNext"
    >
      下一页
    </i-button>
    <i-button
      v-if="btnList.includes('last')"
      size="small"
      :disabled="maxPage == page"
      @click="handleEnd"
    >
      尾页
    </i-button>
  </div>
</template>

<script>
import eventBus from '../core/event.js';

/**
 * 报表分页控件。
 *
 * @description 由旧宿主在 settings 中提供页码、总条数与每页条数；按钮显示顺序由 btnList 决定。
 *   组件沿用原实现的事件总线监听方式与页码边界，不把裸全局读取改成新的宿主协议。
 */
export default {
  name: 'pagination',
  _scopeId: 'data-v-39512faf',
  props: {
    /** 按顺序筛选并显示的分页按钮键：first、prev、total、paging、next、last。 */
    btnList: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      page: 1,
      total: 10,
      currentPageSize: 10,
      maxPage: 0,
      inputPage: 1,
      pageList: [],
    };
  },
  /**
   * 从宿主 settings 初始化分页状态，并订阅报表引擎发出的总条数更新。
   *
   * @returns {void}
   */
  created() {
    const settings = xs.data.settings;
    this.page = settings.page || 1;
    this.total = settings.total || 1;
    // 旧实现把它挂在实例上而非 data，保持非响应式行为。
    this.pageSize = settings.pageSize || 10;
    this.pageList = settings.pageSizeList || [
      { value: 10, label: '10条/页' },
      { value: 20, label: '20条/页' },
      { value: 30, label: '30条/页' },
      { value: 40, label: '40条/页' },
      { value: 60, label: '60条/页' },
      { value: 400, label: '400条/页' },
    ];
    // 沿用原实现：事件总线的订阅不随组件销毁解绑；重复创建多个分页时会各自更新。
    eventBus.on('pagination:updateTotalRecord', (total) => {
      this.getPaginationTotal(total);
    });
  },
  watch: {
    /** 页码变化时立即把输入框同步到当前页；首次创建也会执行。 */
    page: {
      immediate: true,
      handler() {
        this.inputPage = this.page;
      },
    },
  },
  methods: {
    /**
     * 接收集合总记录数并刷新总页数。
     * @param {number} total 后端返回的总记录数。
     * @returns {void}
     */
    getPaginationTotal(total) {
      this.maxPage = Math.ceil(total / this.currentPageSize);
      this.total = total;
    },
    /**
     * 仅更新当前每页条数，不触发分页回调和总页数计算，保留原方法契约。
     * @param {number} pageSize 每页条数。
     * @returns {void}
     */
    getCurrentPageSize(pageSize) {
      this.currentPageSize = pageSize;
    },
    /**
     * 处理页码输入。仅接受空串或一位数字，非法输入清空输入框。
     * @param {Event} inputEvent Views 输入组件的 on-change 事件，经 target.value 读取当前输入。
     * @returns {void}
     * @remarks 原实现还有读取 xs.data.settings.page 与 this.page 的无效表达式；无赋值副作用，还原时省略。
     */
    handleInputChange(inputEvent) {
      const value = inputEvent.target.value;
      if (/^\d?$/.test(value)) {
        this.page = +value;
        this.inputPage = this.page;
        this.handleEmit('input');
      } else {
        this.inputPage = '';
      }
    },
    /**
     * 切换每页条数：回到第一页、同步宿主 settings 并通知报表引擎。
     * @param {number} pageSize 新每页条数。
     * @returns {void}
     */
    handleSelectChange(pageSize) {
      this.page = 1;
      this.currentPageSize = pageSize;
      xs.data.settings.pageSize = pageSize;
      this.maxPage = Math.ceil(this.total / this.currentPageSize);
      this.handleEmit('pageSize');
    },
    /**
     * 翻到上一页；已在第一页时不触发回调。
     * @returns {void}
     */
    handlePrev() {
      if (this.page > 1) {
        this.page--;
        this.handleEmit('last');
      }
    },
    /**
     * 翻到下一页；已在末页时不触发回调。
     * @returns {void}
     * @remarks 方法名的旧拼写 handlNext 被模板和既有调用依赖，保持不变。
     */
    handlNext() {
      if (this.page < this.maxPage) {
        this.page++;
        this.handleEmit('next');
      }
    },
    /**
     * 跳到第一页并通知报表引擎。
     * @returns {void}
     */
    handleFirst() {
      this.page = 1;
      this.handleEmit('first');
    },
    /**
     * 跳到末页并通知报表引擎。
     * @returns {void}
     */
    handleEnd() {
      this.page = this.maxPage;
      this.handleEmit('end');
    },
    /**
     * 把当前页、每页条数和操作类型交给宿主提供的 getPageResult。
     * @param {'input'|'pageSize'|'last'|'next'|'first'|'end'} action 分页动作。
     * @returns {void}
     * @remarks 保留裸全局 getPageResult；旧宿主不提供该回调时的异常也是既有契约。
     */
    handleEmit(action) {
      getPageResult(this.page, this.currentPageSize, action);
    },
  },
};
</script>

<style>
/*
 * 来源：原 JimuReport 1.7.4 编译样式中 data-v-39512faf 作用域（8 条规则）。
 * 保留显式属性选择器和原规则顺序；SFC 编译生成的选择器不额外叠加 scoped。
 */
.pagination[data-v-39512faf] {
    align-items: center;
    display: flex
}.pagination .ivu-btn[data-v-39512faf] {
    margin-right: 4px
}.pagination[data-v-39512faf] .ivu-input {
    padding-left: 0;
    padding-right: 0;
    text-align: center;
    width: 35px
}.pagination .text[data-v-39512faf] {
    margin-left: 2px;
    white-space: nowrap
}.pagination .ivu-select[data-v-39512faf] {
    margin-right: 4px
}.pagination .ivu-select[data-v-39512faf] .ivu-select-selection .ivu-select-selected-value {
    padding-left: 3px;
    padding-right: 18px
}.pagination .ivu-select[data-v-39512faf] .ivu-select-selection .ivu-select-arrow {
    right: 2px
}.pagination .ivu-select[data-v-39512faf] .ivu-select-item {
    padding: 2px 0 2px 6px
}
</style>
