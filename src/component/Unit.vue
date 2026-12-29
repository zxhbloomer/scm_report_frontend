<template>
  <div class="unit-wrap"><Select v-bind="$attrs" v-model="configData.addon"><Option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</Option></Select> <Input type="text" v-bind="$attrs" v-model="configData.moenyUnit" /></div>
</template>

<script>
export default {
  name: 'Unit',
  _scopeId: 'data-v-5b94d218',
  props: ['configData'],
  data() {
    return {
      list: [
        { label: '前缀', value: 'prepend' },
        { label: '后缀', value: 'append' },
      ],
    };
  },
};
</script>
