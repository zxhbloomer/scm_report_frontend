<template>
  <div class="dateShowType-wrap">
    <Select v-bind="$attrs" v-model="configData.dateShowType" @on-change="handleChange">
      <Option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</Option>
    </Select>
  </div>
</template>

<script>
export default {
  name: 'DateShowType',
  _scopeId: 'data-v-539fa410',
  props: ['configData'],
  data() {
    return {
      list: [
        { label: '年', value: 'year', format: 'yyyy' },
        { label: '年-月', value: 'month', format: 'yyyy-MM' },
        { label: '年-月-日', value: 'date', format: 'yyyy-MM-dd' },
      ],
    };
  },
  methods: {
    handleChange(value) {
      const selected = this.list.find((item) => item.value == value);
      if (selected) {
        this.configData.dateFormat = selected.format;
      }
    },
  },
};
</script>
