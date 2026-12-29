<template>
  <RadioGroup v-model="configData.h_align">
    <Radio v-for="item in radioOptions" :key="item.value" :label="item.value" v-bind="$attrs">{{ item.label }}</Radio>
  </RadioGroup>
</template>

<script>
export default {
  name: 'HAlign',
  _scopeId: 'data-v-d35b5b44',
  props: ['configData'],
  data() {
    return {
      radioOptions: [
        { value: 'left', label: '居左' },
        { value: 'center', label: '居中' },
        { value: 'right', label: '居右' },
      ],
    };
  },
};
</script>
