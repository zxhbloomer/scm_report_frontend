<template>
  <Select v-model="configData.areaType">
    <Option v-for="item in options" :key="item.value" :value="item.value">{{ item.label }}</Option>
  </Select>
</template>

<script>
export default {
  name: 'AreaType',
  _scopeId: 'data-v-3c83a268',
  props: ['configData'],
  data() {
    return {
      options: [
        { label: '省', value: 'province' },
        { label: '省-市', value: 'city' },
        { label: '省-市-区', value: 'region' },
      ],
    };
  },
};
</script>
