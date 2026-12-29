<template>
  <div class="JSwitch-wrap" :class="[h_align]">
    <i-Switch v-model="switchVal" v-on:on-change="handleChange" v-bind="$attrs"></i-Switch>
  </div>
</template>

<script>
/**
 * 填报设计器与预览中的开关字段组件。
 *
 * 外层承载对齐样式，内层复用全局 i-Switch。组件以 value 作为模型值，
 * 按设计态配置的 switchOpen/switchClose 映射布尔状态，同时保留原
 * changeValue、on-change 与 customChange 事件契约。
 */
export default {
  name: 'JSwitch',
  _scopeId: 'data-v-b8562bb0',
  props: ['h_align', 'value', 'switchOpen', 'switchClose'],
  model: {
    /** 受控开关值由父级通过 value 传入。 */
    prop: 'value',
    /** 用户切换时向父级回传配置的开/关业务值。 */
    event: 'changeValue',
  },
  data() {
    return {
      /** i-Switch 的视觉状态；由 value 是否等于 switchOpen 推导。 */
      switchVal: false,
    };
  },
  watch: {
    /** 立即同步外部 value；后续更新继续覆盖本地视觉状态。 */
    value: {
      immediate: true,
      handler(value) {
        // 旧件使用宽松相等：数字、布尔和字符串按原逻辑映射到同一开关状态。
        // eslint-disable-next-line eqeqeq
        this.switchVal = value == this.switchOpen;
      },
    },
  },
  created() {
    // 保留设计器初始化时按原值回填字段展示文本的约定。
    this.setCellDefaultValue();
  },
  methods: {
    /**
     * 在已有值时通知宿主回填默认展示文本，不修改父级传入的 value。
     * 空值（null/undefined）不触发事件；显示文本仍按原实现“是/否”生成。
     */
    setCellDefaultValue() {
      if (this.value !== null && this.value !== undefined) {
        this.$emit('customChange', {
          originValue: this.value,
          value: this.switchVal === true ? '是' : '否',
        });
      }
    },
    /**
     * 接收 i-Switch 的切换结果并广播到受控值和表单监听方。
     * 原有三个事件全部保留：changeValue 用于 v-model，on-change 供
     * 旧模板监听，customChange 供填表引擎接收默认值/变更记录。
     * 不在此处根据开关结果直接写回 value，以免改变旧组件的受控流程。
     * @param {boolean} checked i-Switch 回传的最新开关状态。
     */
    handleChange(checked) {
      const mappedValue = checked ? this.switchOpen : this.switchClose;
      this.$emit('changeValue', mappedValue);
      this.$emit('on-change', mappedValue);
      this.$emit('customChange', {
        originValue: checked,
        // 旧件按 1 == checked 判断“是”，保留对数值和字符串 1 的兼容。
          // eslint-disable-next-line eqeqeq
          value: checked == 1 ? '是' : '否',
      });
    },
  },
};
</script>

<style>
/*
 * 来源：原 JimuReport 1.7.4 编译样式中 data-v-b8562bb0 作用域（4 条规则）。
 * 保留显式属性选择器和原规则顺序；SFC 仅承载此普通 style，不额外叠加 scoped。
 */
.JSwitch-wrap[data-v-b8562bb0] {
    align-items: center;
    display: flex;
    height: 100%;
    padding: 0 4px
}.JSwitch-wrap.left[data-v-b8562bb0] {
    justify-content: left
}.JSwitch-wrap.center[data-v-b8562bb0] {
    justify-content: center
}.JSwitch-wrap.right[data-v-b8562bb0] {
    justify-content: right
}
</style>
