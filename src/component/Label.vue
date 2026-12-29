<template>
  <div class="Label-wrap">
    <p class="text">Label(填写单元格位置):</p>
    <div>
      <Input
        :value="value"
        type="text"
        placeholder="例：B2、C3"
        @input="handleInput"
        @on-blur="handleBlur"
      />
      <p>{{ configData.labelText }}</p>
    </div>
  </div>
</template>

<script>
const cellPositionPattern = /^[a-zA-Z]+[1-9]\d*$/;

export default {
  name: 'Label',
  _scopeId: 'data-v-f80756ec',
  props: ['configData'],
  data() {
    return { value: '' };
  },
  watch: {
    'configData.label': {
      immediate: true,
      handler() {
        this.value = this.configData.label;
      },
    },
    value() {
      if (cellPositionPattern.test(this.value)) {
        this.configData.label = this.value.toLocaleUpperCase();
      }
    },
  },
  methods: {
    handleInput(value) {
      this.value = typeof value === 'string' ? value.trim() : value;
    },
    handleBlur() {
      if (!this.value) {
        this.$Message.warning({ content: '请输入Label单元格位置~' });
      } else if (cellPositionPattern.test(this.value)) {
        xs.sheet.fillFormDesign.setCellStar(this.configData, this.value);
      } else {
        this.$Message.warning({ content: '请输入正确的Label单元格位置~' });
      }
    },
  },
};
</script>
