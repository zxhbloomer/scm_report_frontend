<template>
  <div class="unit-wrap"><Select v-bind="$attrs" v-model="configData.addon"><Option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</Option></Select> <Input type="text" v-bind="$attrs" v-model="configData.moenyUnit" /></div>
</template>

<script>
export default {
  name: 'Unit',
  _scopeId: 'data-v-5b94d218',
  props: ['configData'],
  data() {
    return {
      list: [
        { label: '前缀', value: 'prepend' },
        { label: '后缀', value: 'append' },
      ],
    };
  },
};
</script>

<style>
/* 从原拆分块 scope-5b94d218.css 原样迁入；选择器保留显式 data-v-5b94d218 作用域，不启用二次编译的 scoped 属性。 */
.unit-wrap[data-v-5b94d218] {
    display: flex
}.unit-wrap .ivu-select[data-v-5b94d218] {
    margin-right: 8px;
    width: 50%
}.unit-wrap .ivu-input-type-text[data-v-5b94d218] {
    flex: 1
}
</style>
