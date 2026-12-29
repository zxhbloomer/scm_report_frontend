<template>
  <div>
    <div class="wrap">
      <div class="left">
        <Input
          v-if="active === 0"
          v-model="selectVal"
          readonly
          placeholder="点击选择用户"
          :clearable="true"
          @click.native="handleAdd"
        >
          <SvgIcon slot="prepend" name="role" className="roleIcon" />
        </Input>
        <i-input
          v-else
          :value="inputVal"
          placeholder="请输入系统变量"
          @input="handleInput"
          @on-blur="handleInputBlur"
          @on-change="handleInputChange"
        >
          <SvgIcon slot="prepend" name="role" className="roleIcon" />
        </i-input>
      </div>
      <div class="right" @click="handleToogle">
        <Poptip trigger="hover" :content="panel[active].msg" placement="top-end">
          <SvgIcon name="toogleDefaultValue" />
        </Poptip>
      </div>
    </div>
    <JUserModal
      v-if="modal.show"
      :multiple="multiple"
      :apiUrl="apiUrl"
      :checkedData="checkedData"
      @onClose="handleModalClose"
      @onGetUser="handleGetUser"
    />
  </div>
</template>

<script>
import { CELL_IMAGE_PATTERN, FORMULA_IMAGE_PATTERN } from '../core/app-utils.js';
import userModalModule from '../jmsheet/module-321.js';

const JUserModal = userModalModule.a;

export default {
  name: 'UserDefaultVal',
  _scopeId: 'data-v-65694c5d',
  components: { JUserModal },
  props: ['configData'],
  data() {
    return {
      selectVal: '',
      active: 0,
      panel: {
        0: { msg: '点击切换到输入系统变量或数据集' },
        1: { msg: '点击切换到选择用户' },
        2: { msg: '点击切换到选择用户' },
      },
      inputVal: '',
      pickerVal: '',
      placeholder: '',
      checkedData: [],
      modal: { show: false },
    };
  },
  computed: {
    apiUrl() {
      return this.configData.apiUrl;
    },
    multiple() {
      return this.configData.multiple;
    },
  },
  watch: {
    selectVal() {
      if (this.selectVal === '') {
        this.configData.defaultValue = '';
        delete this.configData.defaultCheckedOptions;
        this.checkedData = [];
      }
    },
    'configData.defaultValue'(newVal, oldVal) {
      if (newVal != oldVal && this.active === 2) {
        this.inputVal = newVal !== null && newVal !== undefined ? newVal : '';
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
        const options = this.configData.defaultCheckedOptions;
        if (Array.isArray(options)) {
          this.selectVal = options.map(item => item.realname).join(',');
          this.checkedData = Array.from(options);
        }
      }
    }
  },
  methods: {
    handleAdd(event) {
      if (!event.target.classList.contains('ivu-input-icon-clear')) {
        this.modal.show = true;
      }
    },
    handleModalClose() {
      this.modal.show = false;
    },
    handleGetUser(value) {
      this.configData.defaultCheckedOptions = Array.from(value);
      this.selectVal = value.map(item => item.realname).join(',');
      this.configData.defaultValue = value.map(item => (
        item.id !== null && item.id !== undefined ? item.id.toString() : undefined
      ));
      this.checkedData = Array.from(value);
      this.inputVal = '';
      const sheet = xs.sheet;
      if (sheet != null) {
        sheet.fillFormDesign.setSelectCellText('');
        sheet.vmTextEditor.reloadValue();
      }
      sheet.renderTable();
    },
    handleInput(value) {
      this.inputVal = typeof value === 'string' ? value.trim() : value;
    },
    handleInputBlur() {
      const value = this.inputVal;
      if (value.trim().length) {
        if (FORMULA_IMAGE_PATTERN.test(value) || CELL_IMAGE_PATTERN.test(value)) {
          this.configData.defaultValue = this.inputVal;
        } else {
          this.$Message.warning({ content: '输入的值不符合系统变量或者数据集规则~' });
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
    handleToogle() {
      if (FORMULA_IMAGE_PATTERN.test(this.inputVal) === false) {
        this.inputVal = '';
      }
      this.active = this.active === 0 ? 1 : 0;
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-65694c5d.css 原样迁入；选择器保留显式 data-v-65694c5d 作用域，不启用二次编译的 scoped 属性。 */
.wrap[data-v-65694c5d] {
    display: flex
}.wrap[data-v-65694c5d] .ivu-input {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0
}.wrap .left[data-v-65694c5d] {
    flex: 1
}.wrap .left[data-v-65694c5d] .ivu-input-wrapper {
    margin-top: -1px
}.wrap .right[data-v-65694c5d] {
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
}.wrap .right[data-v-65694c5d]:hover {
    color: #2d8cf0
}
</style>
