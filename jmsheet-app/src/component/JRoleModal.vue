<template>
  <div>
    <Modal
      v-model="show"
      title="选择组织角色"
      :mask-closable="false"
      :loading="loading"
      @on-ok="handleOk"
      @on-cancel="handleCancel"
    >
      <div class="content-area">
        <Input v-model="searchVal" placeholder="搜索组织角色" icon="md-search" :clearable="true" />
        <div class="data-area">
          <StatusTip v-if="pageTip.show" :status="pageTip.status" />
          <ul v-else class="list-area">
            <li v-for="item in dataSource" :key="item.id" @click="handleClick(item)">
              <p>
                <SvgIcon name="role" className="roleIcon" />
                <span>{{ item.roleName }}</span>
              </p>
              <Checkbox
                v-if="multiple"
                v-model="item.checked"
                @on-change="handleCheckChange($event, item)"
                @click.native.stop
              />
              <Radio
                v-else
                v-model="item.checked"
                @on-change="handleRadioChange(item)"
                @click.native.stop
              />
            </li>
          </ul>
        </div>
        <Page
          v-if="pagination.total && (pagination.pageNo != 1 || pagination.total > pagination.pageSize)"
          size="small"
          :current="pagination.pageNo"
          :total="pagination.total"
          :page-size="pagination.pageSize"
          show-sizer
          @on-change="handlePageNoChange"
          @on-page-size-change="handlePageSizeChange"
        />
      </div>
    </Modal>
  </div>
</template>

<script>
export default {
  name: 'JRoleModal',
  _scopeId: 'data-v-421bce1e',
  props: {
    multiple: { type: Boolean, default: false },
    apiUrl: { type: String, default: '' },
    checkedData: { type: Array, default: () => [] },
  },
  data() {
    return {
      show: false,
      loading: true,
      dataSource: [],
      searchVal: '',
      checkedRole: [],
      pageTip: { show: true, status: 0 },
      pagination: { pageNo: 1, pageSize: 10, total: 0 },
      timer: null,
    };
  },
  watch: {
    searchVal() {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.req();
      }, 600);
    },
  },
  created() {
    const vm = this;
    window.abc = this;
    setTimeout(() => {
      vm.show = true;
    }, 0);
    if (this.checkedData.length) {
      this.checkedRole = Array.from(this.checkedData);
    }
    this.req();
  },
  methods: {
    req() {
      this.pageTip.show = true;
      const vm = this;
      $http.get({
        url: ''.concat(xs.data.settings.domain, '/jmreport/form/getRoleList'),
        data: {
          queryAll: false,
          apiUrl: this.apiUrl,
          pageNo: this.pagination.pageNo,
          pageSize: this.pagination.pageSize,
          roleName: this.searchVal.trim(),
        },
        success(response) {
          if (response != null && response.data != null && response.data.length) {
            if (vm.checkedRole != null && vm.checkedRole.length) {
              response.data.forEach((item) => {
                if (vm.checkedRole.findIndex((entry) => entry.id == item.id) != -1) {
                  item.checked = true;
                }
              });
            }
            vm.dataSource = response.data;
            vm.pageTip.show = false;
          } else {
            vm.pageTip.status = 1;
          }
          vm.pagination.total = response.total;
        },
        fail() {
          vm.pageTip.status = 2;
        },
      });
    },
    handleClick(item) {
      if (this.multiple) {
        item.checked = !item.checked;
        this.handleCheckChange(!!item.checked, item);
      } else {
        if (item.checked) return;
        item.checked = true;
        this.handleRadioChange(item);
      }
    },
    handleCheckChange(checked, item) {
      if (checked) {
        this.checkedRole.push(Object.assign({}, item));
      } else {
        const index = this.checkedRole.findIndex((entry) => entry.id == item.id);
        if (index != -1) {
          this.checkedRole.splice(index, 1);
        }
      }
      this.dataSource = Array.from(this.dataSource);
    },
    handleRadioChange(item) {
      const vm = this;
      if (this.checkedRole.length) {
        this.dataSource.forEach((entry) => {
          if (vm.checkedRole.findIndex((old) => old.id == entry.id) != -1) {
            entry.checked = false;
          }
        });
      }
      this.checkedRole = [item];
      this.dataSource = Array.from(this.dataSource);
    },
    handleOk() {
      const vm = this;
      this.loading = true;
      if (this.checkedRole.length) {
        this.$emit('onGetRole', Array.from(this.checkedRole));
        this.handleCancel();
      } else {
        this.$Message.warning({
          content: '还没有选择角色~',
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
    handlePageNoChange(pageNo) {
      this.pagination.pageNo = pageNo;
      this.req();
    },
    handlePageSizeChange(pageSize) {
      this.pagination.pageNo = 1;
      this.pagination.pageSize = pageSize;
      this.req();
    },
  },
};
</script>

<style>
/* 从原拆分块 scope-421bce1e.css 原样迁入；选择器保留显式 data-v-421bce1e 作用域，不启用二次编译的 scoped 属性。 */
.ivu-input-type-text[data-v-421bce1e] {
    margin-bottom: 16px
}.data-area[data-v-421bce1e] {
    height: 300px;
    overflow: auto
}.data-area ul li[data-v-421bce1e] {
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    list-style: none;
    padding: 5px 0 5px 3px
}.data-area ul li[data-v-421bce1e]:hover {
    background-color: #f5f5f5
}.data-area ul li .roleIcon[data-v-421bce1e] {
    height: 16px;
    width: 16px
}.ivu-page[data-v-421bce1e] {
    display: flex;
    justify-content: center
}.ivu-page[data-v-421bce1e] li {
    margin: 0 4px!important
}
</style>
