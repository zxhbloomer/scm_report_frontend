<template>
  <i-switch v-bind="$attrs" v-model="configData.isRangTime" />
</template>

<script>
export default {
  name: 'IsRangTime',
  _scopeId: 'data-v-8b47c3be',
  props: ['configData'],
  watch: {
    'configData.isRangTime': {
      immediate: true,
      handler(value) {
        this.configData.timeType = value ? 'timerange' : 'time';
      },
    },
  },
};
</script>
