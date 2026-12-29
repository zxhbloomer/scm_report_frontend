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
