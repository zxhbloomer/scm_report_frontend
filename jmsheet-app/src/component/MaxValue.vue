<template>
  <div class="maxValue-wrap"><InputNumber v-bind="$attrs" :disabled="!configData.componentFlag || configData.isLimitMaxNum" v-model="configData.maxNum" /> <Checkbox v-bind="$attrs" v-model="configData.isLimitMaxNum">不限制</Checkbox></div>
</template>

<script>
export default {
  name: 'MaxValue',
  _scopeId: 'data-v-113eb1da',
  props: ['configData'],
};
</script>

<style>
/* 从原拆分块 scope-113eb1da.css 原样迁入；选择器保留显式 data-v-113eb1da 作用域，不启用二次编译的 scoped 属性。 */
.maxValue-wrap[data-v-113eb1da] {
    align-items: center;
    display: flex
}.maxValue-wrap .ivu-input-number[data-v-113eb1da] {
    margin-right: 16px;
    width: 60%
}
</style>
