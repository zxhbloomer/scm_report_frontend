<template>
  <i-switch v-bind="$attrs" v-model="configData.multiple" />
</template>

<script>
export default {
  name: 'IsMultiple',
  _scopeId: 'data-v-040f8f3e',
  props: ['configData'],
};
</script>
