<template>
  <div>
    <Modal
      v-model="show"
      title="选择用户"
      :mask-closable="false"
      :loading="loading"
      @on-ok="handleOk"
      @on-cancel="handleCancel"
    >
      <div class="content-area">
        <div class="searchArea">
          <div>
            <span class="label">真实姓名</span>
            <Input v-model="searchRealname" placeholder="搜索真实姓名" icon="md-search" :clearable="true" />
          </div>
          <div>
            <span class="label">用户账号</span>
            <Input v-model="searchUsername" placeholder="搜索用户账号" icon="md-search" :clearable="true" />
          </div>
        </div>
        <div class="data-area">
          <StatusTip v-if="pageTip.show" :status="pageTip.status" />
          <ul v-else class="list-area">
            <li v-for="item in dataSource" :key="item.id" @click="handleClick(item)">
              <p>
                <span class="avatar" />
                <span class="realname">{{ item.realname }}</span>
                <span class="username">({{ item.username }})</span>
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
import helper from '../core/helper.js';

export default {
  name: 'JUser',
  _scopeId: 'data-v-60bfc7d6',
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
      searchUsername: '',
      searchRealname: '',
      checkedUser: [],
      pageTip: { show: true, status: 0 },
      pagination: { pageNo: 1, pageSize: 10, total: 0 },
      timer: null,
    };
  },
  created() {
    const vm = this;
    setTimeout(() => {
      vm.show = true;
    }, 0);
    if (this.checkedData.length) {
      this.checkedUser = helper.cloneDeep(this.checkedData);
    }
    this.req();
  },
  watch: {
    searchRealname() {
      const vm = this;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        vm.req();
      }, 600);
    },
    searchUsername() {
      const vm = this;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        vm.req();
      }, 600);
    },
  },
  methods: {
    req() {
      this.pageTip.show = true;
      const vm = this;
      $http.get({
        url: ''.concat(xs.data.settings.domain, '/jmreport/form/getUserList'),
        data: {
          queryAll: false,
          apiUrl: this.apiUrl,
          pageNo: this.pagination.pageNo,
          pageSize: this.pagination.pageSize,
          username: this.searchUsername.trim(),
          realname: this.searchRealname.trim(),
        },
        success(response) {
          if (response != null && response.data != null && response.data.length) {
            if (vm.checkedUser != null && vm.checkedUser.length) {
              response.data.forEach((item) => {
                if (vm.checkedUser.findIndex((entry) => entry.id == item.id) != -1) {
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
        this.checkedUser.push({ ...item });
      } else {
        const index = this.checkedUser.findIndex((entry) => entry.id == item.id);
        if (index != -1) this.checkedUser.splice(index, 1);
      }
      this.dataSource = helper.cloneDeep(this.dataSource);
    },
    handleRadioChange(item) {
      if (this.checkedUser.length) {
        this.dataSource.forEach((current) => {
          if (this.checkedUser.findIndex((entry) => entry.id == current.id) != -1) {
            current.checked = false;
          }
        });
      }
      this.checkedUser = [item];
      this.dataSource = helper.cloneDeep(this.dataSource);
    },
    handleOk() {
      const vm = this;
      if (this.checkedUser.length) {
        this.$emit('onGetUser', helper.cloneDeep(this.checkedUser));
        this.handleCancel();
      } else {
        this.$Message.warning({ content: '还没有选择用户~' });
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
/* 从原拆分块 scope-60bfc7d6.css 原样迁入；选择器保留显式 data-v-60bfc7d6 作用域，不启用二次编译的 scoped 属性。 */
.searchArea[data-v-60bfc7d6] {
    margin-bottom: 16px
}.searchArea>div[data-v-60bfc7d6],.searchArea[data-v-60bfc7d6] {
    align-items: center;
    display: flex
}.searchArea>div[data-v-60bfc7d6]:first-child {
    margin-right: 16px
}.searchArea>div .label[data-v-60bfc7d6] {
    margin-right: 6px;
    white-space: nowrap
}.data-area[data-v-60bfc7d6] {
    height: 300px;
    overflow: auto
}.data-area ul li[data-v-60bfc7d6] {
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    list-style: none;
    margin: 4px 0;
    padding: 5px 0 5px 3px
}.data-area ul li[data-v-60bfc7d6]:hover {
    background-color: #eee
}.data-area ul li .userIcon[data-v-60bfc7d6] {
    height: 16px;
    width: 16px
}.data-area p[data-v-60bfc7d6] {
    align-items: center;
    display: flex
}.data-area .avatar[data-v-60bfc7d6] {
    background-image: url(icons/14af1f76bbe688e22bd987f73890c704.png);
    background-size: 100% auto;
    border-radius: 50%;
    height: 24px;
    margin-right: 6px;
    width: 24px
}.data-area .realname[data-v-60bfc7d6] {
    line-height: 1;
    margin-right: 6px
}.data-area .username[data-v-60bfc7d6] {
    color: #bcbcbc;
    font-size: 12px;
    line-height: 1
}.ivu-page[data-v-60bfc7d6] {
    display: flex;
    justify-content: center
}.ivu-page[data-v-60bfc7d6] li {
    margin: 0 4px!important
}
</style>
