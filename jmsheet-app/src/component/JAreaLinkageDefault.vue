<template>
  <div class="DateDefaultVal-wrap">
    <div class="left">
      <JAreaLinkage v-if="active === 0" v-model="inputVal" :showRang="configData.areaType" @changeValue="handleChange" />
      <i-input v-else :value="inputVal" :placeholder="placeholder" @input="handleInput" @on-blur="handleInputBlur" @on-change="handleInputChange" />
    </div>
    <div class="right" @click="handleToogle">
      <Poptip trigger="hover" :content="panel[active].msg" placement="top-end">
        <SvgIcon name="toogleDefaultValue" />
      </Poptip>
    </div>
  </div>
</template>

<script>
import { FORMULA_IMAGE_PATTERN, CELL_IMAGE_PATTERN } from '../core/app-utils.js';

export default {
  name: 'JAreaLinkageDefault',
  _scopeId: 'data-v-41cec990',
  props: ['configData', 'componentType'],
  data() {
    return {
      active: 0,
      panel: {
        0: { msg: '点击切换到输入系统变量或数据集' },
        1: { msg: '点击切换到选择省市区' },
        2: { msg: '点击切换到选择省市区' },
      },
      inputVal: '',
      pickerVal: '',
      placeholder: '',
    };
  },
  watch: {
    'configData.defaultValue'(value, oldValue) {
      if (value != oldValue && this.active === 2) {
        this.inputVal = value != null ? value : '';
      }
    },
  },
  created() {
    const value = this.configData.defaultValue;
    if (value) {
      if (FORMULA_IMAGE_PATTERN.test(value)) {
        this.active = 1;
        this.inputVal = value;
      } else if (CELL_IMAGE_PATTERN.test(value)) {
        this.active = 2;
        this.inputVal = value;
      } else {
        this.active = 0;
        this.inputVal = value;
      }
    }
  },
  methods: {
    handleInput(value) {
      this.inputVal = typeof value === 'string' ? value.trim() : value;
    },
    handleInputBlur() {
      const value = this.inputVal;
      if (value.trim().length) {
        if (FORMULA_IMAGE_PATTERN.test(value) || CELL_IMAGE_PATTERN.test(value)) {
          this.configData.defaultValue = this.inputVal;
        } else {
          this.$Message.warning({
            content: '输入的值不符合系统变量或者数据集规则~',
          });
          this.inputVal = '';
        }
      } else {
        this.configData.defaultValue = '';
      }
      const sheet = xs.sheet;
      if (sheet != null) {
        sheet.fillFormDesign.setSelectCellText(this.inputVal);
        sheet.vmTextEditor.reloadValue();
      }
      sheet.renderTable();
    },
    handleInputChange() {
      if (CELL_IMAGE_PATTERN.test(this.inputVal)) {
        this.active = 2;
        const sheet = xs.sheet;
        if (sheet != null) {
          sheet.fillFormDesign.setSelectCellText(this.inputVal);
          sheet.vmTextEditor.reloadValue();
        }
      }
    },
    handleChange(value) {
      if (value.toString() !== '') {
        const sheet = xs.sheet;
        this.configData.defaultValue = value.length ? value : '';
        if (sheet != null) {
          sheet.fillFormDesign.setSelectCellText('');
          sheet.vmTextEditor.reloadValue();
        }
        sheet.renderTable();
      }
    },
    handleToogle() {
      this.inputVal = '';
      this.active = this.active === 0 ? 1 : 0;
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-41cec990.css 原样迁入；选择器保留显式 data-v-41cec990 作用域，不启用二次编译的 scoped 属性。 */
.DateDefaultVal-wrap[data-v-41cec990] {
    display: flex
}.DateDefaultVal-wrap[data-v-41cec990] .ivu-input {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0
}.DateDefaultVal-wrap .left[data-v-41cec990] {
    flex: 1
}.DateDefaultVal-wrap .left[data-v-41cec990] .ivu-date-picker {
    width: 100%
}.DateDefaultVal-wrap .right[data-v-41cec990] {
    align-items: center;
    border: 1px solid #dcdee2;
    border-bottom-right-radius: 4px;
    border-left: none;
    border-top-right-radius: 4px;
    cursor: pointer;
    display: flex;
    height: 28px;
    justify-content: center;
    width: 32px
}.DateDefaultVal-wrap .right[data-v-41cec990]:hover {
    color: #2d8cf0
}
</style>
