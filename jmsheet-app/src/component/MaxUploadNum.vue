<template>
  <InputNumber v-model="configData.maxUploadNum" :min="1" />
</template>

<script>
export default {
  name: 'MaxUploadNum',
  _scopeId: 'data-v-3f60dee3',
  props: ['configData'],
};
</script>
