<template>
  <div class="box switchClose-wrap">
    <Input v-bind="$attrs" v-model="configData.switchClose" :clearable="true" @on-blur="handleBlur" />
  </div>
</template>

<script>
export default {
  name: 'SwitchClose',
  _scopeId: 'data-v-0e8527c8',
  props: ['configData'],
  methods: {
    handleBlur() {
      if (!this.configData.switchClose) {
        this.configData.switchClose = 'N';
      }
    },
  },
};
</script>
