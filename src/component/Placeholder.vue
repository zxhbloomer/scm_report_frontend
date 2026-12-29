<template>
  <div class="box placeholder-wrap">
    <i-input v-bind="$attrs" v-model="configData.placeholder" />
  </div>
</template>

<script>
export default {
  name: 'Placeholder',
  _scopeId: 'data-v-cea13b0a',
  props: {
    configData: {
      type: Object,
    },
  },
  data() {
    return {};
  },
};
</script>
