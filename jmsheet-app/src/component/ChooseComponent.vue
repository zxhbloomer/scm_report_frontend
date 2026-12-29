<template>
  <div class="chooseComponent">
    <i-select v-if="show" v-model="selectVal" filterable :transfer="true" @on-change="handleChange">
      <i-option v-for="(item, index) in viewComponents" :key="index" :value="item.value" :label="item.name">
        <span class="icon" :class="item.value"></span>
        <span>{{ item.name }}</span>
      </i-option>
    </i-select>
  </div>
</template>

<script>
import eventBus from '../core/event.js';
import registry from '../jmsheet/module-97.js';

export default {
  name: 'ChooseComponent',
  _scopeId: 'data-v-46e944a7',
  props: ['configData'],
  data() {
    return {
      show: true,
      selectVal: '',
      viewComponents: registry.d(),
    };
  },
  watch: {
    'configData.componentFlag': {
      immediate: true,
      deep: true,
      handler(value, oldValue) {
        this.selectVal = value;
        if (value == '' && oldValue) {
          this.show = false;
          this.$nextTick(() => {
            this.show = true;
          });
        }
      },
    },
  },
  methods: {
    handleChange(value) {
      eventBus.emit('toggleComponent', value);
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-46e944a7.css 原样迁入；选择器保留显式 data-v-46e944a7 作用域，不启用二次编译的 scoped 属性。 */
.ivu-select-item[data-v-46e944a7] {
    align-items: center;
    display: flex
}.ivu-select-item .icon[data-v-46e944a7] {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 16px;
    margin-right: 8px;
    width: 20px
}.ivu-select-item .icon.input-text[data-v-46e944a7] {
    background-image: url(icons/de79603e9b9e76e5ccfe6ba66bbca5a9.png)
}.ivu-select-item .icon.input-textarea[data-v-46e944a7] {
    background-image: url(icons/a895f5bcca8e0a060062db3f4a758973.png)
}.ivu-select-item .icon.InputNumber[data-v-46e944a7] {
    background-image: url(icons/ba56dd5a5031de2cccf9fff4f7f3c28c.png)
}.ivu-select-item .icon.JMoney[data-v-46e944a7] {
    background-image: url(icons/ead92ece2ae10096ba29a22210ac227d.png)
}.ivu-select-item .icon.JRadio[data-v-46e944a7] {
    background-image: url(icons/980ea88a541df482929d78a2840b4dc3.png)
}.ivu-select-item .icon.JCheckbox[data-v-46e944a7] {
    background-image: url(icons/b40fded0e835332026ad0c36d6daf91b.png)
}.ivu-select-item .icon.JSelect[data-v-46e944a7] {
    background-image: url(icons/103cbc39b0120f578bcc4a9decb3cd3c.png)
}.ivu-select-item .icon.DatePicker-date[data-v-46e944a7] {
    background-image: url(icons/aba35a0e86d3ebdfeab766eea1ec155b.png)
}.ivu-select-item .icon.DatePicker-time[data-v-46e944a7] {
    background-image: url(icons/accd24c00ddefae3d3196534b30df992.png)
}.ivu-select-item .icon.TimePicker[data-v-46e944a7] {
    background-image: url(icons/68ca9a3decf7b08f2d9d57a11043b0b4.png)
}.ivu-select-item .icon.JSwitch[data-v-46e944a7] {
    background-image: url(icons/d4971fde2a58df375b197040502f6a85.png)
}.ivu-select-item .icon.JUploadImage[data-v-46e944a7] {
    background-image: url(icons/b4d8d324a60c544726564112d4521c55.png)
}.ivu-select-item .icon.JUploadFile[data-v-46e944a7] {
    background-image: url(icons/ca991aa3dc9f8179675fef7858e5d8d8.png)
}.ivu-select-item .icon.JSelectTree[data-v-46e944a7] {
    background-image: url(icons/3c422ea1f4f50f505c0e0a0488c410af.png)
}.ivu-select-item .icon.ColorPicker[data-v-46e944a7] {
    background-image: url(icons/abfefca2e7df6739b5a82f81dc81dfa1.png)
}.ivu-select-item .icon.JDepartment[data-v-46e944a7] {
    background-image: url(icons/30cd313649636d1da96cdf81849d5353.png)
}.ivu-select-item .icon.JAreaLinkage[data-v-46e944a7] {
    background-image: url(icons/1609814c672fcef6c05116ba32a141ec.png)
}.ivu-select-item .icon.JUser[data-v-46e944a7] {
    background-image: url(icons/20ed77390cbe7a7cb74e63ec0d5c89bb.png)
}.ivu-select-item .icon.JRole[data-v-46e944a7] {
    background-image: url(icons/ae3e34eab36823a69d94f0f31aa54e4f.png)
}
</style>
