<template>
  <i-switch v-bind="$attrs" v-model="configData.alpha" />
</template>

<script>
export default {
  name: 'ColorAlpha',
  _scopeId: 'data-v-202e37da',
  props: ['configData'],
};
</script>
