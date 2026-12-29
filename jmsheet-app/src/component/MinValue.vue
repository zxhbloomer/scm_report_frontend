<template>
  <div class="minValue-wrap"><InputNumber v-bind="$attrs" :disabled="!configData.componentFlag || configData.isLimitMinNum" v-model="configData.minNum" /> <Checkbox v-bind="$attrs" v-model="configData.isLimitMinNum">不限制</Checkbox></div>
</template>

<script>
export default {
  name: 'MinValue',
  _scopeId: 'data-v-e9fc33aa',
  props: ['configData'],
};
</script>

<style>
/* 从原拆分块 scope-e9fc33aa.css 原样迁入；选择器保留显式 data-v-e9fc33aa 作用域，不启用二次编译的 scoped 属性。 */
.minValue-wrap[data-v-e9fc33aa] {
    align-items: center;
    display: flex
}.minValue-wrap .ivu-input-number[data-v-e9fc33aa] {
    margin-right: 16px;
    width: 60%
}
</style>
