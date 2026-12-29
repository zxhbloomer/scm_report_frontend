<template>
  <div class="verify-wrap">
    <Label v-if="configData.required" :configData="configData" />
    <CheckboxGroup v-model="value" @on-change="handleCheckChange">
      <Checkbox v-bind="$attrs" :label="1">必填</Checkbox>
      <Checkbox v-bind="$attrs" :label="2">不允许重复</Checkbox>
      <Checkbox v-if="['input-text', 'input-textarea'].includes(configData.componentFlag)" v-bind="$attrs" :label="3" @click.native="handleClickFormat">限定输入格式</Checkbox>
    </CheckboxGroup>
    <Modal v-model="modal.show" :width="modal.width" :title="modal.title" :loading="modal.loading" @on-ok="handleOk" @on-cancel="handleCancel">
      <div class="modal-content">
        <div class="left">
          <p class="tip">选择下方常用表达式或自定义输入</p>
          <ul>
            <li v-for="item in modal.list" :key="item.label" @click="handleClickReg(item)">{{ item.label }}</li>
          </ul>
        </div>
        <div class="right">
          <div class="box">
            <p class="tip">正则表达式</p>
            <Input type="textarea" rows="4" :clearable="true" v-model="modal.reg" @on-change="handleRegChange" />
          </div>
          <div class="box">
            <p class="tip">错误提示</p>
            <Input :clearable="true" v-model="modal.errorTip" />
          </div>
          <div class="box testBox" :class="modal.testClassFlag">
            <p class="tip">测试</p>
            <Input v-model="modal.testText" @on-change="handleTestTextChange" />
            <p class="verifyTip">{{ modal.verifyTip }}</p>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script>
import Label from './Label.vue';

function createPresetList() {
  return [
    { "label": "字母", "reg": "^[A-Za-z]*$", "errorTip": ""},
    { "label": "字母数字", "reg": "^[A-Za-z0-9]*$", "errorTip": ""},
    { "label": "数字", "reg": "^\\d*$", "errorTip": ""},
    { "label": "大写字母", "reg": "^[A-Z]*$", "errorTip": ""},
    { "label": "小写字母", "reg": "^[a-z]*$", "errorTip": ""},
    { "label": "6个字母", "reg": "^\\w{6}$", "errorTip": ""},
    { "label": "6个数字", "reg": "^\\d{6}$", "errorTip": ""},
    { "label": "邮政编码", "reg": "^\\d{4,6}$", "errorTip": ""},
    { "label": "IP地址", "reg": "^((2(5[0-5]|[0-4]\\d))|[0-1]?\\d{1,2})(.((2(5[0-5]|[0-4]\\d))|[0-1]?\\d{1,2})){3}$", "errorTip": ""},
    { "label": "链接", "reg": "^https?://\\w+.\\w+.\\w+.*$", "errorTip": ""},
    { "label": "车牌号", "reg": "^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领]\\w{4,9}$", "errorTip": ""},
    { "label": "身份证号", "reg": "^\\d{17}[\\dX]$", "errorTip": ""},
    { "label": "中国护照", "reg": "(^[EeKkGgDdSsPpHh]\\d{8}$)|(^(([Ee][a-fA-F])|([DdSsPp][Ee])|([Kk][Jj])|([Mm][Aa])|(1[45]))\\d{7}$)", "errorTip": ""},
  ];
}

function createModalState() {
  return {
    show: false,
    title: '限定输入格式',
    width: 800,
    list: createPresetList(),
    reg: '',
    errorTip: '',
    testText: '',
    testResult: null,
    testClassFlag: '',
    verifyTip: '',
    loading: true,
  };
}

export default {
  name: 'Verify',
  components: { Label },
  props: ['configData'],
  data() {
    return { value: [], pattern: '', patternErrorTip: '', modal: createModalState() };
  },
  watch: {
    configData: {
      immediate: true,
      handler(value, oldValue) {
        if (value === oldValue) return;
        this.value = [];
        this.pattern = '';
        this.patternErrorTip = '';
        this.modal = createModalState();
        if (value.required) this.value.push(1);
        if (value.unique) this.value.push(2);
        if (value.pattern) { this.pattern = value.pattern; this.value.push(3); }
        if (value.patternErrorTip) this.patternErrorTip = value.patternErrorTip;
      },
    },
    'modal.testResult'(value) {
      this.modal.testClassFlag = value === true ? 'success' : value === false ? 'fail' : '';
    },
  },
  methods: {
    setVal() {
      const required = this.value.find((item) => item === 1);
      this.configData.required = !!required;
      const unique = this.value.find((item) => item === 2);
      this.configData.unique = !!unique;
      const patterned = this.value.find((item) => item === 3);
      if (patterned) {
        this.configData.pattern = this.pattern;
        if (this.patternErrorTip) this.configData.patternErrorTip = this.patternErrorTip;
      }
    },
    handleClickReg(item) {
      this.modal.reg = item.reg;
      this.modal.errorTip = `请输入${item.label}`;
      this.verifyText({ failText: `请输入${item.label}` });
    },
    handleClickFormat() {
      const patterned = this.value.find((item) => item === 3);
      this.modal.show = true;
      if (this.pattern) this.modal.reg = this.pattern;
      if (this.patternErrorTip) this.modal.errorTip = this.patternErrorTip;
      if (patterned) {
        setTimeout(() => { this.value.push(3); }, 3);
      } else {
        setTimeout(() => { this.value = this.value.filter((item) => item != 3); }, 10);
      }
    },
    handleCheckChange() {
      setTimeout(() => { this.setVal(); }, 100);
    },
    handleRegChange() { this.verifyText(); },
    handleTestTextChange() { this.verifyText(); },
    verifyText() {
      if (this.modal.reg && this.modal.testText) {
        if (new RegExp(`${this.modal.reg}`).test(this.modal.testText)) {
          this.modal.testResult = true;
          this.modal.verifyTip = '校验通过';
        } else {
          this.modal.testResult = false;
          const preset = this.modal.list.find((item) => item.reg === this.modal.reg);
          this.modal.verifyTip = preset ? `请输入${preset.label}` : '校验不通过';
        }
      } else {
        this.modal.testResult = null;
        this.modal.verifyTip = '';
      }
    },
    handleOk() {
      if (this.modal.reg) {
        if (this.modal.errorTip) {
          this.modal.loading = false;
          this.value.push(3);
          this.pattern = this.modal.reg;
          this.patternErrorTip = this.modal.errorTip;
          this.setVal();
          this.restModal();
          this.modal.show = false;
        } else {
          this.modal.loading = true;
          this.$Message.warning({ content: '请输入错误提示' });
          this.$nextTick(() => {
            this.modal.loading = false;
            setTimeout(() => { this.modal.loading = true; }, 0);
          });
        }
      } else {
        this.modal.show = false;
        this.modal.loading = false;
        this.value = this.value.filter((item) => item != 3);
        this.pattern = '';
        this.patternErrorTip = '';
        this.configData.pattern = '';
        this.configData.patternErrorTip = '';
        this.restModal();
      }
    },
    handleCancel() { this.restModal(); },
    restModal() { this.modal = { ...this.modal }; },
  },
  _scopeId: 'data-v-4d3fa5c3',
};
</script>

<style>
/* 从原拆分块 scope-4d3fa5c3.css 原样迁入；选择器保留显式 data-v-4d3fa5c3 作用域，不启用二次编译的 scoped 属性。 */
.ivu-checkbox-group[data-v-4d3fa5c3] {
    display: flex;
    flex-direction: column
}.ivu-checkbox-group .ivu-checkbox-group-item[data-v-4d3fa5c3] {
    margin-bottom: 8px
}.modal-content[data-v-4d3fa5c3] {
    color: #606266;
    display: flex
}.modal-content .left[data-v-4d3fa5c3] {
    width: 250px
}.modal-content .left .tip[data-v-4d3fa5c3] {
    color: #a0a0a0;
    font-size: 12px;
    margin-bottom: 10px
}.modal-content .left li[data-v-4d3fa5c3] {
    cursor: pointer;
    list-style: none;
    margin-bottom: 8px
}.modal-content .left li[data-v-4d3fa5c3]:hover {
    color: #57a3f3
}.modal-content .right[data-v-4d3fa5c3] {
    flex: 1
}.modal-content .right .box[data-v-4d3fa5c3] {
    margin-bottom: 18px
}.modal-content .right .box .tip[data-v-4d3fa5c3] {
    margin-bottom: 8px
}.modal-content .right .testBox .verifyTip[data-v-4d3fa5c3] {
    display: none
}.modal-content .right .testBox.success .verifyTip[data-v-4d3fa5c3] {
    color: #67c23a;
    display: block
}.modal-content .right .testBox.success[data-v-4d3fa5c3] .ivu-input {
    border-color: #67c23a
}.modal-content .right .testBox.fail .verifyTip[data-v-4d3fa5c3] {
    color: #f56c6c;
    display: block
}.modal-content .right .testBox.fail[data-v-4d3fa5c3] .ivu-input {
    border-color: #f56c6c
}
</style>
