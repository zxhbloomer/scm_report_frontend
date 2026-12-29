<template>
  <div class="DateDefaultVal-wrap">
    <div class="left">
      <DatePicker v-if="active === 0" v-model="pickerVal" :type="configData.dateShowType" :dateFormat="configData.dateFormat" @on-change="handlePickerChange" />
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
  name: 'DateDefaultVal',
  _scopeId: 'data-v-0d8cc2e4',
  props: ['configData', 'componentType'],
  data() {
    return {
      active: 0,
      panel: {
        0: { msg: '点击切换到输入系统变量或数据集' },
        1: { msg: '点击切换到选择时间' },
        2: { msg: '点击切换到选择时间' },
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
        this.pickerVal = value;
      }
    }
    this.placeholder = '请输入系统变量或数据集';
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
    handlePickerChange(value) {
      this.configData.defaultValue = value;
      const sheet = xs.sheet;
      if (sheet != null) {
        sheet.fillFormDesign.setSelectCellText('');
        sheet.vmTextEditor.reloadValue();
      }
      sheet.renderTable();
    },
    handleToogle() {
      if (!FORMULA_IMAGE_PATTERN.test(this.inputVal)) {
        this.inputVal = '';
      }
      this.active = this.active === 0 ? 1 : 0;
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-0d8cc2e4.css 原样迁入；选择器保留显式 data-v-0d8cc2e4 作用域，不启用二次编译的 scoped 属性。 */
.DateDefaultVal-wrap[data-v-0d8cc2e4] {
    display: flex
}.DateDefaultVal-wrap[data-v-0d8cc2e4] .ivu-input {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0
}.DateDefaultVal-wrap .left[data-v-0d8cc2e4] {
    flex: 1
}.DateDefaultVal-wrap .left[data-v-0d8cc2e4] .ivu-date-picker {
    width: 100%
}.DateDefaultVal-wrap .right[data-v-0d8cc2e4] {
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
}.DateDefaultVal-wrap .right[data-v-0d8cc2e4]:hover {
    color: #2d8cf0
}
</style>
