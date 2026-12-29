<template>
  <div class="box defaultVal-wrap">
    <Input v-bind="$attrs" :value="inputVal" @input="handleInput" @on-change="handleChange" />
  </div>
</template>

<script>
export default {
  name: 'DefaultVal',
  _scopeId: 'data-v-066234a7',
  props: ['configData'],
  data() {
    return {
      inputVal: '',
    };
  },
  watch: {
    'configData.defaultValue'(newVal, oldVal) {
      if (newVal != oldVal) {
        this.inputVal = newVal !== null && newVal !== undefined ? newVal : '';
      }
    },
  },
  created() {
    const value = this.configData.defaultValue;
    this.inputVal = value !== null && value !== undefined ? value : '';
  },
  methods: {
    handleInput(value) {
      this.inputVal = typeof value === 'string' ? value.trim() : value;
    },
    handleChange() {
      this.configData.defaultValue = this.inputVal;
      const sheet = xs.sheet;
      if (sheet != null) {
        sheet.fillFormDesign.setSelectCellText(this.inputVal);
        sheet.vmTextEditor.reloadValue();
      }
    },
  },
};
</script>
