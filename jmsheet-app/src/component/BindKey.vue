<template>
  <div class="bindKey-wrap">
    <Input
      v-bind="$attrs"
      :value="value"
      @input="handleInput"
      @on-change="handleChange"
      @on-blur="handleBlur"
    />
  </div>
</template>

<script>
const FIELD_PATTERN = /^[a-zA-Z]+\w*$/;

export default {
  name: 'BindKey',
  _scopeId: 'data-v-ae9414fa',
  props: ['configData'],
  data() {
    const field = this.configData.field;
    return {
      value: field !== null && field !== undefined ? field : '',
      inputVal: null,
    };
  },
  created() {
    console.log('this.configData.field:', this.configData.field);
  },
  watch: {
    'configData.field'(newVal) {
      this.value = newVal;
    },
  },
  methods: {
    handleInput(value) {
      this.value = typeof value === 'string' ? value.trim() : value;
    },
    handleChange(event) {
      const value = event.target.value;
      if (value) {
        if (FIELD_PATTERN.test(event.target.value)) {
          this.inputVal = value;
        } else {
          this.$Message.warning({ content: '只允许输入字母、数字、下划线且只能字母开头~' });
          let match = value.match(/[a-zA-Z]+\w*/);
          match = match ? match[0] : '';
          this.inputVal = match;
          this.$nextTick(() => {
            this.value = match;
          });
        }
      } else {
        this.inputVal = value;
      }
    },
    handleBlur() {
      if (this.inputVal !== null) {
        if (this.inputVal === '' && this.value === '') {
          this.$Message.warning({ content: '数据绑定Key不能为空~' });
          setTimeout(() => {
            this.value = this.configData.field;
          }, 500);
          return;
        }
        if (this.inputVal.length) {
          if (FIELD_PATTERN.test(this.inputVal)) {
            const configs = xs.data.vmDesignViewArea.getFlatPageConfig();
            if (Array.prototype.find.call(configs, item => item.field === this.inputVal)) {
              this.$Message.warning({ content: '字段名有重复，请重新输入~' });
              this.value = this.configData.field;
            } else {
              this.configData.field = this.inputVal;
              this.inputVal = null;
            }
          } else {
            this.$Message.warning({ content: '只允许输入字母、数字、下划线且只能字母开头~' });
          }
        }
      }
    },
  },
};
</script>
