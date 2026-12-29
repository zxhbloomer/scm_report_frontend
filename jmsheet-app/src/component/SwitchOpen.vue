<template>
  <div class="box switchOpen-wrap">
    <Input v-bind="$attrs" v-model="configData.switchOpen" :clearable="true" @on-blur="handleBlur" />
  </div>
</template>

<script>
export default {
  name: 'SwitchOpen',
  _scopeId: 'data-v-5d75fe95',
  props: ['configData'],
  methods: {
    handleBlur() {
      if (!this.configData.switchOpen) {
        this.configData.switchOpen = 'Y';
      }
    },
  },
};
</script>
