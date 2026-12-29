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
