<template>
  <div class="DepartmentDefault-wrap">
    <Input v-bind="$attrs" :value="inputVal" @input="handleInput" @on-blur="handleInputBlur" />
  </div>
</template>

<script>
import { FORMULA_IMAGE_PATTERN } from '../core/app-utils.js';

export default {
  name: 'DepartmentDefault',
  _scopeId: 'data-v-b3928a76',
  props: ['configData'],
  data() {
    return {
      inputVal: this.configData.defaultValue,
    };
  },
  methods: {
    handleInput(value) {
      this.inputVal = typeof value === 'string' ? value.trim() : value;
    },
    handleInputBlur() {
      const value = this.inputVal;
      if (!value) {
        return;
      }
      if (FORMULA_IMAGE_PATTERN.test(value)) {
        this.configData.defaultValue = this.inputVal;
      } else {
        this.$Message.warning({
          content: '输入的值不符合系统变量规则~',
        });
      }
    },
  },
};
</script>
