<template>
  <div class="BindDb-wrap">
    <ul>
      <li v-for="(item, index) in db" :key="item.dbTable + item.dbField" class="item">
        <div class="left">
          <Select :transfer="true" v-model="item.dbTable" @on-change="value => handledbTableChange(value, item, index)" @click.native="handleRemember(item)">
            <Option v-for="(option, optionIndex) in tableName" :key="optionIndex" :disabled="getTableDisabled(option)" :value="option.value">{{ option.label }}</Option>
          </Select>
          <Select :transfer="true" filterable v-model="item.dbField" @on-change="value => handledbFieldChange(value, item)">
            <Option v-for="(field, fieldIndex) in item.fieldOptions" :key="fieldIndex" :value="field.COLUMN_NAME">{{ showLabel(field.COLUMN_NAME, field.COLUMN_COMMENT) }}</Option>
          </Select>
        </div>
        <div class="right">
          <SvgIcon class="addDB-icon" name="addDB" @click.native="handleAdd(index)" />
          <SvgIcon class="delDB-icon" name="delDB" @click.native="handleDel(index)" />
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import cloneDeepModule from '../jmsheet/module-1459.js';
import eventBus from '../core/event.js';
import { containsCell, forEachCellInRange } from '../core/app-utils.js';
import { xy2expr } from '../core/alphabet.js';

const cloneDeep = cloneDeepModule.a;
const EMPTY_BINDING = { dbTable: '', dbField: '', fieldOptions: [] };
let tableFieldsByName = {};
let rememberedTable = null;

export default {
  name: 'BindDb',
  props: {
    configData: { type: Object, default() {} },
    options: { type: Array, default() { return []; } },
  },
  data() {
    return { db: [{ ...EMPTY_BINDING }], tableName: [] };
  },
  created() {
    tableFieldsByName = {};
    if (vm.submitTables != null && vm.submitTables.length) this.options = cloneDeep(vm.submitTables);
    this.analysis();
    const bindings = this.configData.dbFieldBind;
    if (bindings != null && bindings.length) {
      const rows = cloneDeep(bindings);
      rows.forEach((row) => {
        if (!tableFieldsByName[row.dbTable]) {
          this.tableName.push({ value: row.dbTable, label: row.dbTable.split(',')[1] });
          tableFieldsByName[row.dbTable] = [{ COLUMN_NAME: row.dbField, COLUMN_COMMENT: '' }];
        }
        row.fieldOptions = tableFieldsByName[row.dbTable];
      });
      this.db = rows;
    } else {
      this.db = [{ ...EMPTY_BINDING }];
    }
    rememberedTable = null;
    eventBus.on('bindDb-drop', (payload) => {
      const { dbTable, dbField } = payload;
      this.handleDrop({ dbTable, dbField });
    });
  },
  destroyed() {
    eventBus.off('bindDb-drop');
  },
  methods: {
    analysis() {
      const entries = [];
      this.options.forEach((option) => {
        entries.push({ value: option.tableName, label: option.handlerName });
        tableFieldsByName[option.tableName] = option.fields;
      });
      this.tableName = entries;
      console.log('this.tableName：', this.tableName);
    },
    handleDrop(payload) {
      const { dbTable, dbField } = payload;
      const rows = this.db;
      if (rows.find((row) => row.dbTable === dbTable && row.dbField === dbField)) return;
      const { result, message } = this.isBindTableName({ value: dbTable });
      if (result === false) {
        this.$Message.warning({ content: message });
        return;
      }
      if (this.isBindDbTable({ tableName: dbTable }) == 0) return;
      if (rows.length === 1 && rows[0].dbTable == '') rows.splice(0, 1);
      if (this.isBoundTableFiled({ dbTable, field: dbField })) return;
      const index = rows.find((row) => row.dbTable === dbTable);
      if (index === -1) {
        rows.push({ dbTable, dbField, fieldOptions: tableFieldsByName[dbTable] });
      } else {
        rows.splice(index, 1, { dbTable, dbField, fieldOptions: tableFieldsByName[dbTable] });
      }
      this.db = Array.from(rows);
      this.configData.dbFieldBind = this.db.map((row) => ({ dbTable: row.dbTable, dbField: row.dbField }));
      this.$Message.success({ content: '绑定成功~' });
    },
    isBindTableName(payload) {
      const value = payload.value;
      const { sheet, data } = xs;
      const range = data.recordSubTableOrCollection.range;
      const handlers = vm.submitHandlersData != null ? vm.submitHandlersData : [];
      if (handlers.length == 0) return { result: true };
      const mainHandler = handlers.find((item) => item.isMain);
      let mainTable = mainHandler.dbTable;
      const source = mainHandler.dbSource;
      mainTable = source.concat(',', mainTable);
      if (value === mainTable && mainHandler && range.length) {
        const selected = sheet.fillFormDesign.selectedLos;
        if (range.find((item) => containsCell(item, selected))) {
          const page = data.vmDesignViewArea.pageConfig;
          let bindings = [];
          page.main.forEach((item) => { if (Array.isArray(item.dbFieldBind)) bindings.push(item.dbFieldBind); });
          bindings = bindings.flat(1);
          if (bindings.find((item) => item.dbTable === mainTable)) {
            return { result: false, message: '该字段在子表\\集合范围外已被绑定，子表\\集合内不可再绑定' };
          }
        } else {
          const page = data.vmDesignViewArea.pageConfig;
          const groups = [];
          Object.entries(page.sub).forEach(([key, group]) => { groups.push(...Array.from(group)); });
          let bindings = [];
          groups.forEach((item) => { if (Array.isArray(item.dbFieldBind)) bindings.push(item.dbFieldBind); });
          bindings = bindings.flat(1);
          if (bindings.find((item) => item.dbTable === mainTable)) {
            return { result: false, message: '该字段在子表\\集合内已被绑定，子表\\集合范围外不可再绑定' };
          }
        }
      }
      return { result: true };
    },
    isBindDbTable(payload) {
      const tableName = payload.tableName;
      const { sheet, data } = xs;
      const parts = tableName.split(',');
      const source = parts[0];
      const table = parts[1];
      const handler = vm.submitHandlersData.find((item) => item.dbTable === table && item.dbSource === source);
      const range = data.recordSubTableOrCollection.range;
      let result = true;
      if (range.length) {
        const selected = sheet.fillFormDesign.selectedLos;
        let target = null;
        const found = range.find((item) => {
          if (containsCell(item, selected)) { target = item; return true; }
          return false;
        });
        if (found && target) {
          forEachCellInRange({
            range: target,
            callback: ({ ri, ci }) => {
              const cell = data.getCell(ri, ci);
              if (cell != null && cell.fillForm && cell.fillForm.dbFieldBind != null && cell.fillForm.dbFieldBind.length && (ri != selected.ri || ci != selected.ci)) {
                const bindings = cell.fillForm.dbFieldBind;
                if (bindings.find((item) => item.dbTable != tableName)) {
                  this.$Message.warning({ content: `同一个子表\\集合内只能绑定一个数据集。(${xy2expr(ci, ri)} 单元格绑定了其他数据集)` });
                  result = false;
                  return true;
                }
              }
            },
          });
        }
      } else if (handler && handler.isMain == 0 && !handler.fkField) {
        const selected = sheet.fillFormDesign.selectedLos;
        if (range != null && range.length && selected) {
          if (range.findIndex((item) => containsCell(item, selected)) === -1) {
            // A selection outside every configured subtable group is checked against the main form.
          } else if (data.vmDesignViewArea.pageConfig.main.length) {
            const match = this.tableName.find((item) => item.value === tableName);
            const option = match != null ? match : {};
            const label = option.label;
            this.$Message.warning({ content: `请在数据源${label}中的${table}表设置外键~` });
            result = false;
          }
        }
      }
      return result;
    },
    isBoundTableFiled(payload) {
      const { dbTable, field } = payload;
      let duplicate = false;
      const configs = xs.data.vmDesignViewArea.getFlatPageConfig();
      let bindings = [];
      configs.forEach((item) => {
        if (Array.isArray(item.dbFieldBind)) {
          const cloned = cloneDeep(item.dbFieldBind);
          cloned.forEach((binding) => { binding.ci = item.ci; binding.ri = item.ri; });
          bindings.push(cloned);
        }
      });
      bindings = bindings.flat(1);
      const match = bindings.find((item) => item.dbTable == dbTable && item.dbField == field);
      if (match) {
        this.$Message.warning({ content: `不能重复选择同一个表且同一个字段。(和单元格 ${xy2expr(match.ci, match.ri)} 有重复)` });
        duplicate = true;
      }
      return duplicate;
    },
    getTableDisabled(option) {
      return !this.isBindTableName({ value: option.value }).result;
    },
    handledbFieldChange(field, row) {
      if (this.isBoundTableFiled({ field, dbTable: row.dbTable }) === false) {
        this.configData.dbFieldBind = this.db.map((item) => ({ dbTable: item.dbTable, dbField: item.dbField }));
      }
    },
    handleRemember(row) {
      console.log('click:', row);
      rememberedTable = row.dbField && row.dbTable ? row.dbTable : null;
    },
    handledbTableChange(tableValue, row, index) {
      let removed = null;
      if (row.dbField && rememberedTable) {
        const oldIndex = this.configData.dbFieldBind.findIndex((item) => item.dbTable === rememberedTable && item.dbField === row.dbField);
        if (oldIndex !== -1) {
          this.configData.dbFieldBind.splice(oldIndex, 1);
          removed = { dbTable: rememberedTable, dbField: row.dbField };
        }
      }
      delete row.dbField;
      row.fieldOptions = cloneDeep(tableFieldsByName[tableValue]);
      setTimeout(() => {
        this.db = Array.from(this.db);
        if (this.isBindDbTable({ tableName: tableValue }) === false && removed) {
          setTimeout(() => {
            this.db[index] = { ...removed, fieldOptions: cloneDeep(tableFieldsByName[removed.dbTable]) };
            this.db = Array.from(this.db);
            this.configData.dbFieldBind = this.db.map((item) => ({ dbTable: item.dbTable, dbField: item.dbField }));
          }, 0);
        }
      }, 0);
    },
    handleAdd() { this.db.push({ ...EMPTY_BINDING }); },
    handleDel(index) {
      const removed = this.db.splice(index, 1)[0];
      if (removed.dbTable && removed.dbField) {
        const oldIndex = this.configData.dbFieldBind.findIndex((item) => item.dbTable === removed.dbTable && item.dbField === removed.dbField);
        if (oldIndex !== -1) this.configData.dbFieldBind.splice(oldIndex, 1);
      }
      if (this.db.length == 0) this.db = [{ ...EMPTY_BINDING }];
    },
    showLabel(field, comment) { return comment ? `${field} [${comment}]` : `${field}`; },
  },
  _scopeId: 'data-v-8ee84d12',
};
</script>

<style>
/* 从原拆分块 scope-8ee84d12.css 原样迁入；选择器保留显式 data-v-8ee84d12 作用域，不启用二次编译的 scoped 属性。 */
.BindDb-wrap[data-v-8ee84d12] .ivu-select-dropdown {
    max-width: 177px!important
}.BindDb-wrap .item[data-v-8ee84d12] {
    align-items: center;
    border-bottom: 1px solid #dbdde1;
    display: flex;
    list-style: none;
    padding: 6px 4px
}.BindDb-wrap .item[data-v-8ee84d12]:last-child {
    border-bottom: none;
    margin-bottom: 0
}.BindDb-wrap .item[data-v-8ee84d12]:nth-child(2n) {
    background-color: hsla(0,0%,97%,.8)
}.BindDb-wrap .item .ivu-select[data-v-8ee84d12]:first-child {
    margin-bottom: 5px
}.BindDb-wrap .item .left[data-v-8ee84d12] {
    flex: 1;
    margin-right: 8px
}.BindDb-wrap .item .left[data-v-8ee84d12] .ivu-select-item {
    max-width: 100%;
    overflow: hidden;
    padding-left: 8px;
    padding-right: 0;
    text-overflow: ellipsis;
    white-space: nowrap
}.BindDb-wrap .item .right[data-v-8ee84d12] {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 24px
}.BindDb-wrap .item .right svg[data-v-8ee84d12] {
    color: #abaaaa;
    cursor: pointer;
    height: 21px;
    transition: color .3s ease;
    width: 21px
}.BindDb-wrap .item .right svg[data-v-8ee84d12]:hover {
    color: #515a6e
}.BindDb-wrap .item .right svg[data-v-8ee84d12]:first-child {
    margin-bottom: 6px
}
</style>
