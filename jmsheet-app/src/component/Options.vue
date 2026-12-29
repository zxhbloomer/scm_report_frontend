<template>
  <div class="options-wrap">
    <Select v-bind="$attrs" :transfer="true" v-model="configData.dataSource">
      <Option v-for="item in dataSource" :key="item.value" :value="item.value">{{ item.label }}</Option>
    </Select>
    <template v-if="configData.dataSource === 'static'">
      <div class="static-options">
        <ul>
          <li v-for="(item, index) in configData.options" :key="item.value">
            <Input v-bind="$attrs" type="text" v-model="item.label" />
            <Button v-bind="$attrs" @click="delHandle(item, index)">删除</Button>
          </li>
        </ul>
        <p class="add" @click="handleAdd">+添加选项</p>
      </div>
    </template>
    <template v-else-if="configData.dataSource === 'dict'">
      <Input v-model="configData.dictName" placeholder="请选择字典" readonly @click.native="handleOpenModal" />
      <CheckedDictModal v-if="modal.show" @onClose="handleModalClose" @onGetDict="handleGetDict" />
    </template>
    <template v-else-if="configData.dataSource === 'api'">
      <Input v-model="configData.apiUrl" placeholder="请输入api地址" />
    </template>
    <template v-else-if="configData.dataSource === 'tableDict'">
      <ul class="tableDict">
        <li>
          <label>数据源</label>
          <Select filterable clearable :transfer="true" v-model="configData.tDict_dataOrigin" @on-change="handleDataOriginChange">
            <Option v-for="item in dataOriginOptions" :key="item.id" :value="item.id">{{ item.name }}</Option>
          </Select>
        </li>
        <li>
          <label>数据库表</label>
          <Select filterable :disabled="tableNameOptions.length == 0" clearable :transfer="true" v-model="configData.tDict_tableName" @on-change="reqQueryTableFields" @on-query-change="reqTableName">
            <Option v-for="item in tableNameOptions" :key="item.name" :value="item.name">{{ item.name }}</Option>
          </Select>
        </li>
        <li>
          <label>存储字段</label>
          <Select filterable :disabled="fieldOptions.length == 0" clearable :transfer="true" v-model="configData.tDict_valueField">
            <Option v-for="item in fieldOptions" :key="item.COLUMN_NAME" :value="item.COLUMN_NAME">{{ showSelectdOptions(item) }}</Option>
          </Select>
        </li>
        <li>
          <label>显示字段</label>
          <Select filterable :disabled="fieldOptions.length == 0" clearable v-model="configData.tDict_labelField">
            <Option v-for="item in fieldOptions" :key="item.COLUMN_NAME" :value="item.COLUMN_NAME">{{ showSelectdOptions(item) }}</Option>
          </Select>
        </li>
      </ul>
    </template>
  </div>
</template>

<script>
import CheckedDictModal from './CheckedDictModal.vue';

let tableRequestTimer = null;

export default {
  name: 'Options',
  components: { CheckedDictModal },
  props: ['configData'],
  data() {
    return {
      modal: { show: false },
      dataSource: [
        { label: '静态数据源', value: 'static' },
        { label: '数据字典', value: 'dict' },
        { label: 'Api', value: 'api' },
        { label: '表字典', value: 'tableDict' },
      ],
      dataOriginOptions: [],
      tableNameOptions: [],
      fieldOptions: [],
    };
  },
  watch: {
    'configData.dataSource'(value) {
      if (value === 'tableDict') this.reqDataOrigin();
    },
  },
  created() {
    if (this.configData.dataSource === 'tableDict') {
      this.reqDataOrigin();
      if (this.configData.tDict_tableName) this.reqTableName(this.configData.tDict_tableName);
      if (this.configData.tDict_tableName && (this.configData.tDict_tableName || this.configData.tDict_labelField)) {
        this.reqQueryTableFields(false);
      }
    }
  },
  methods: {
    reqDataOrigin() {
      $http.get({
        url: `${xs.data.settings.domain}/jmreport/initDataSource`,
        contentType: 'json',
        success: (data) => {
          if (data != null && data.length) this.dataOriginOptions = Array.from(data);
          else this.$Message.warning({ content: '数据源接口数据为空~' });
        },
        fail: () => { this.$Message.warning({ content: '数据源接口查询失败，请重试~' }); },
      });
    },
    showSelectdOptions(item) {
      if (item.COLUMN_COMMENT != null && item.COLUMN_COMMENT.length) return `${item.COLUMN_NAME} [${item.COLUMN_COMMENT}]`;
      return `${item.COLUMN_NAME}`;
    },
    handleDataOriginChange() {
      this.tableNameOptions = [];
      this.fieldOptions = [];
      this.$nextTick(() => {
        this.configData.tDict_tableName = '';
        this.configData.tDict_valueField = '';
        this.configData.tDict_labelField = '';
      });
      this.reqTableName();
    },
    reqTableName(tableName = '') {
      clearTimeout(tableRequestTimer);
      tableRequestTimer = setTimeout(() => {
        $http.post({
          url: `${xs.data.settings.domain}/jmreport/queryTableName`,
          data: { dbSource: this.configData.tDict_dataOrigin, tableName, pageNo: 1, pageSize: 50 },
          success: (result) => {
            if (result != null && result.pageList != null && result.pageList.length) this.tableNameOptions = Array.from(result.pageList);
            else this.$Message.warning({ content: '数据库接口数据为空~' });
          },
          fail: () => { this.$Message.warning({ content: '数据库接口查询失败，请重试~' }); },
        });
      }, 200);
    },
    reqQueryTableFields(resetFields) {
      if (!(arguments.length > 0 && resetFields !== undefined) || resetFields) {
        this.$nextTick(() => {
          this.configData.tDict_valueField = '';
          this.configData.tDict_labelField = '';
        });
      }
      this.fieldOptions = [];
      $http.post({
        url: `${xs.data.settings.domain}/jmreport/queryTableFields`,
        data: { dbSource: this.configData.tDict_dataOrigin, tableName: this.configData.tDict_tableName },
        success: (result) => {
          if (result != null && result.length) this.fieldOptions = Array.from(result);
          else this.$Message.warning({ content: '查询表所有字段接口数据为空~' });
        },
        fail: () => { this.$Message.warning({ content: '查询表所有字段接口查询失败，请重试~' }); },
      });
    },
    handleAdd() {
      const next = this.configData.options.length + 1;
      this.configData.options.push({ label: `选项${next}`, value: `${next.toString()}` });
    },
    delHandle(item, index) {
      this.configData.options.splice(index, 1);
    },
    handleOpenModal(event) {
      if (!event.target.classList.contains('ivu-input-icon-clear')) this.modal.show = true;
    },
    handleModalClose() { this.modal.show = false; },
    handleGetDict(result) {
      const { dictName, dictCode } = result;
      this.configData.dictName = dictName;
      this.configData.dictCode = dictCode;
    },
  },
  _scopeId: 'data-v-30654828',
};
</script>

<style>
/* 从原拆分块 scope-30654828.css 原样迁入；选择器保留显式 data-v-30654828 作用域，不启用二次编译的 scoped 属性。 */
.ivu-select[data-v-30654828] {
    margin-bottom: 16px
}.static-options li[data-v-30654828] {
    display: flex;
    list-style: none;
    margin-bottom: 8px
}.static-options li .ivu-input-wrapper[data-v-30654828] {
    margin-right: 8px
}.static-options .add[data-v-30654828] {
    color: #57a3f3;
    cursor: pointer;
    font-size: 12px
}.tableDict li[data-v-30654828] {
    margin-bottom: 6px
}
</style>
