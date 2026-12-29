<template>
  <div>
    <Modal
      v-model="show"
      title="提示"
      @on-ok="handleOk"
      @on-cancel="handleCancel"
    >
      <div class="content">
        <p class="text">合并单元格将会采用第一个单元格的数据，其他数据将放弃。</p>
        <p>
          <Checkbox :value="mergeCellTip" @on-change="handleChange">记住此次操作</Checkbox>
        </p>
      </div>
    </Modal>
  </div>
</template>

<script>
/**
 * 合并单元格确认弹窗的 Vue 2 单文件组件。
 *
 * 弹窗保留“记住此次操作”偏好（存储键由旧持久化模块提供），确认后合并当前选区并刷新表体，
 * 取消则仅回退一次历史记录并重置工具栏；组件本身保持全局 Modal/Checkbox 依赖。
 */
import * as persistence from '../jmsheet/module-84.js';

export default {
  name: 'mergeCellModal',
  _scopeId: 'data-v-6442ed98',
  data() {
    return { show: true, mergeCellTip: false };
  },
  watch: {
    /** 关闭动画完成后，仅在旧逻辑判断为假值时延迟 300 毫秒向父级发出 close 事件。 */
    show() {
      if (this.show == 0) {
        setTimeout(() => { this.$emit('close'); }, 300);
      }
    },
  },
  created() {
    this.mergeCellTip = !!localStorage.getItem(persistence.i);
  },
  methods: {
    /**
     * 记录用户是否选择“记住此次操作”。
     * @param {boolean} value Checkbox 的当前选中状态。
     */
    handleChange(value) {
      this.mergeCellTip = value;
    },
    /** 按用户偏好保存或清除提示标记，然后合并当前选区、记录历史并刷新表格。 */
    handleOk() {
      if (this.mergeCellTip) localStorage.setItem(persistence.i, 1);
      else localStorage.removeItem(persistence.i);
      const sheetState = xs.data;
      const sheet = xs.sheet;
      sheetState.merge();
      sheetState.change(sheetState.getData());
      sheet.renderTable();
    },
    /** 取消合并，仅弹出最近一条历史记录并恢复工具栏状态。 */
    handleCancel() {
      const sheetState = xs.data;
      const sheet = xs.sheet;
      sheetState.history.undoItems.pop();
      sheet.toolbar.reset();
    },
  },
};
</script>

<style>
/* 原始作用域规则原文迁入；选择器保留显式 data-v-6442ed98，避免再次 scoped 编译改变优先级。 */
.content .text[data-v-6442ed98] {
    padding: 10px 0 24px
}
</style>
