<template>
  <div>
    <Modal
      v-model="show"
      width="800"
      title="选择字典"
      :mask-closable="false"
      :loading="loading"
      @on-ok="handleOk"
      @on-cancel="handleCancel"
    >
      <div class="queryArea">
        <i-form ref="queryParam" :model="queryParam" :label-width="80" style="width: 100%">
          <row>
            <i-col span="8">
              <form-item label="字典名称" prop="dictName">
                <i-input v-model="queryParam.dictName" placeholder="请填写字典名称" />
              </form-item>
            </i-col>
            <i-col span="8">
              <form-item label="字典编号" prop="dictCode">
                <i-input v-model="queryParam.dictCode" placeholder="请填写字典编号" />
              </form-item>
            </i-col>
            <i-col span="8">
              <div class="btnArea">
                <div>
                  <i-button type="primary" @click="loadData(1)">查询</i-button>
                  <i-button @click="resetParam">清空</i-button>
                </div>
                <a @click="handleGoCreateDict">去创建字典 &gt;</a>
              </div>
            </i-col>
          </row>
        </i-form>
      </div>
      <div class="tableArea">
        <i-table
          ref="tableRef"
          border
          stripe
          size="small"
          :loading="dictData.loading"
          :columns="dictData.columns"
          :data="dictData.data"
          @on-select="dictTableSelect"
        />
      </div>
      <div v-if="dictData.data.length" class="pageArea">
        <Page
          size="small"
          :current.sync="dictData.page.page"
          :total="dictData.page.total"
          show-total
          show-elevator
          @on-change="handleCurrentChange"
          @on-page-size-change="handleSizeChange"
        />
      </div>
    </Modal>
  </div>
</template>

<script>
export default {
  name: 'CheckedDictModal',
  _scopeId: 'data-v-4deda935',
  data() {
    return {
      show: true,
      loading: true,
      dictData: {
        loading: true,
        data: [],
        columns: [
          { type: 'selection', width: 60, align: 'center' },
          { title: '字典名称', key: 'dictName', align: 'center' },
          { title: '字典编号', key: 'dictCode', align: 'center' },
          { title: '描述', key: 'description', align: 'center' },
        ],
        page: { page: 1, size: 10, total: 0 },
      },
      queryParam: {},
      checkedDict: [],
    };
  },
  created() {
    this.loadData();
  },
  mounted() {
    window.tableRef = this.$refs.tableRef;
    window._this = this;
  },
  methods: {
    loadData(page) {
      const vm = this;
      const target = this;
      const params = {};
      if (page) {
        params.pageNo = page;
        target.dictData.page.page = params.pageNo;
      } else {
        params.pageNo = target.dictData.page.page;
      }
      params.pageSize = target.dictData.page.size;
      if (this.queryParam.dictCode) {
        params.dictCode = this.queryParam.dictCode;
      }
      if (this.queryParam.dictName) {
        params.dictName = this.queryParam.dictName;
      }
      this.dictData.loading = true;
      $http.get({
        url: ''.concat(xs.data.settings.domain, '/jmreport/dict/list'),
        data: params,
        success(response) {
          target.dictData.data = response.records;
          target.dictData.page.size = response.size;
          target.dictData.page.total = response.total;
          vm.dictData.loading = false;
        },
        fail() {
          vm.dictData.loading = false;
        },
      });
    },
    resetParam() {
      this.queryParam = {};
      this.loadData(1);
    },
    handleSizeChange(size) {
      this.dictData.page.size = size;
      this.loadData();
    },
    handleCurrentChange(page) {
      this.dictData.page.page = page;
      this.loadData();
    },
    dictTableSelect(selection, row) {
      const vm = this;
      selection.forEach((item) => {
        if (item.id !== row.id) {
          const index = vm.dictData.data.findIndex((entry) => entry.id == item.id);
          if (index != -1) {
            vm.$refs.tableRef.toggleSelect(index);
          }
        }
      });
      this.checkedDict = [row];
    },
    handleOk() {
      const vm = this;
      this.loading = true;
      if (this.checkedDict.length) {
        const selected = this.checkedDict[0];
        this.$emit('onGetDict', {
          dictName: selected.dictName,
          dictCode: selected.dictCode,
        });
        this.handleCancel();
      } else {
        this.$Message.warning({
          content: '还没有选择字典~',
        });
        this.$nextTick(() => {
          vm.loading = false;
          setTimeout(() => {
            vm.loading = true;
          }, 0);
        });
      }
    },
    handleCancel() {
      const vm = this;
      this.show = false;
      this.$nextTick(() => {
        setTimeout(() => {
          vm.$emit('onClose');
        }, 300);
      });
    },
    handleGoCreateDict() {
      const vm = this;
      xs.sheet.onSettingEvent('openDict', () => {
        vm.loadData(1);
      });
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-4deda935.css 原样迁入；选择器保留显式 data-v-4deda935 作用域，不启用二次编译的 scoped 属性。 */
.queryArea .ivu-form-item[data-v-4deda935] {
    margin-bottom: 8px
}.tableArea[data-v-4deda935] {
    min-height: 486px
}.tableArea[data-v-4deda935] thead .ivu-table-cell-with-selection {
    display: none
}.btnArea[data-v-4deda935] {
    align-items: end;
    display: flex;
    justify-content: space-between;
    padding-left: 20px
}.btnArea a[data-v-4deda935] {
    font-size: 12px;
    margin-left: 8px;
    vertical-align: middle
}.pageArea[data-v-4deda935] {
    height: 26px;
    margin-top: 16px
}.pageArea .ivu-page[data-v-4deda935] {
    float: right
}
</style>
