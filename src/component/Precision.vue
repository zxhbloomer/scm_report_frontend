<template>
  <div class="Precision-wrap">
    <InputNumber v-bind="$attrs" :min="0" :max="14" v-model="configData.precision" />
  </div>
</template>

<script>
export default {
  name: 'Precision',
  _scopeId: 'data-v-9455c9fa',
  props: ['configData'],
};
</script>
