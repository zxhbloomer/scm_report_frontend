<script type="text/x-template" id="shared-source-list-template">
  <div>
    <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 30px">
      <div style="display: flex">
        <i-input v-model="name" @keyup.enter.native="loadData"
                 placeholder="输入数据集名称，回车搜索"></i-input>
        <Dropdown style="margin-left: 10px" @on-click="addSourceClick" :transfer="true" placement="bottom">
          <i-button href="javascript:void(0)" icon="md-add"  type="primary">
            新增
          </i-button>
          <Dropdown-menu slot="list" size="small" class="shared-source-menu">
            <Dropdown-item name="sqlInfo" class="rightFontSize">SQL数据集</Dropdown-item>
            <Dropdown-item name="apiInfo" class="rightFontSize">API数据集</Dropdown-item>
            <Dropdown-item name="jsonInfo" class="rightFontSize">JSON数据集</Dropdown-item>
            <Dropdown-item name="javabean" class="rightFontSize">JavaBean数据集</Dropdown-item>
          </Dropdown-menu>
        </Dropdown>
      </div>
      <div class="page">
        <Page
                :total="page.total"
                show-total
                show-elevator
                :page-size="page.size"
                show-sizer
                @on-change="handleCurrentChange"
                @on-page-size-change="handleSizeChange"
                size="small">
        </Page>
      </div>
      <div></div>
    </div>
    <div style="padding: 10px 10px" :style="{'max-height':rightHeight +'px','overflow-y':'auto'}">
      <i-table
              size="small"
              style="margin-top: 10px"
              border
              :columns="shareColumns"
              :data="dataSource"
              @on-selection-change="tableSelectChange">
        <template slot-scope="{ row, index }" slot="action">
          <a @click="editSource(row)" style="color:#696969">
            编辑
          </a>
          <Divider type="vertical"></Divider>
          <Poptip confirm title="确定要删除吗?" transfer @on-ok="deleteSharedSource(row)" placement="bottom">
            <a style="margin-left: 4px;color:#696969">
              删除
            </a>
          </Poptip>
        </template>
      </i-table>
    </div>
    <j-data-source-setting v-if="showDataSource" ref="dataSourceRef" @close="handleClose"></j-data-source-setting>
    <j-javabean-setting v-if="showDataSource" ref="javabeanRef" @close="handleClose"></j-javabean-setting>
  </div>
</script>
<script>
    Vue.component('j-shared-source-list', {
        template: '#shared-source-list-template',
        data() {
            return {
                page: { //分页参数
                    page: 1,
                    size: 10,
                    total: 0,
                },
                dataSource: [],
                shareColumns: [
                    {
                        type: 'selection',
                        width: 60,
                    },
                    {
                        title: '数据集编码',
                        key: 'dbCode',
                    },
                    {
                        title: '数据集名称',
                        key: 'dbChName',
                    },
                    {
                        title: '数据集类型',
                        key: 'dbType',
                        render: (h, params) => {
                            let text = "SQL数据集"
                            if (params.row.dbType === '0') {
                                text = "SQL数据集"
                            } else if (params.row.dbType === '1') {
                                text = "API数据集"
                            } else if (params.row.dbType === '2') {
                                text = "JavaBean数据集"
                            } else if (params.row.dbType === '3') {
                                text = "JSON数据集"
                            }
                            return h('span', text)
                        }
                    }, {
                        title: '创建日期',
                        key: 'createTime',
                    },
                    {
                        title: '操作',
                        width: 200,
                        align: 'center',
                        slot: 'action',
                        fixed: 'right'
                    }
                ],
                //选中的key
                selectRowKeys: [],
                //右侧高度
                rightHeight: window.innerHeight - 220,
                //是否显示数据源
                showDataSource: false,
                //sql、api、json的ref
                dataSourceRef: '',
                //javaBean的ref
                javabeanRef: '',
                //搜搜名称
                name: '',
            }
        },
        methods: {
            loadData() {
                $http.get({
                    url: api.getJmReportSharedDbPageList,
                    data: {
                        pageSize: this.page.size,
                        pageNo: this.page.page,
                        name: this.name
                    },
                    success: (result) => {
                        if (result && result.records) {
                            this.page.total = result.total;
                            this.dataSource = result.records;
                        } else {
                            this.dataSource = [];
                            this.page.total = 0;
                        }
                    }
                })
            },
            handleSizeChange(val) {
                this.page.size = val;
                this.loadData();
            },
            handleCurrentChange(val) {
                this.page.page = val;
                this.loadData();
            },
            /**
             * table选中
             *
             * @param selection
             */
            tableSelectChange(selection) {
                this.setSelectRowKeys(selection);
            },
            /**
             * 设置选中的key
             *
             * @param selection
             */
            setSelectRowKeys(selection) {
                if (selection && selection.length > 0) {
                    let arr = [];
                    for (const item of selection) {
                        arr.push(item.id);
                    }
                    this.selectRowKeys = arr;
                } else {
                    this.selectRowKeys = [];
                }
            },
            /**
             * 添加数据源
             * @param value
             */
            addSourceClick(value) {
                this.showDataSource = true;
                if (value === 'javabean') {
                    setTimeout(() => {
                        this.$refs.javabeanRef.javabeanShow(true)
                    }, 100)
                } else {
                    setTimeout(() => {
                        this.$refs.dataSourceRef.onMenuSelect(value, true)
                    }, 100)
                }
            },
            /**
             * 取消分享
             */
            deleteSharedSource(row) {
                $http.post({
                    url: api.delShareDbByDbId,
                    contentType: 'json',
                    data: JSON.stringify({id: row.id}),
                    success: (res) => {
                        this.loadData();
                    }
                });
            },
            /**
             * 新增编辑数据源回调事件
             */
            handleClose() {
                this.showDataSource = false;
                this.loadData();
            },
            /**
             * 编辑数据源
             * @param data
             */
            editSource(data) {
                this.showDataSource = true
                if (data.dbType === '2') {
                    setTimeout(() => {
                        this.$refs.javabeanRef.editById(data.id, true)
                    }, 100)
                } else {
                    setTimeout(() => {
                        this.$refs.dataSourceRef.editById(data.id, true)
                    }, 100)
                }
            }
        }
    })
</script>
<style scoped>
    .shared-source-menu {
        font-size: 14px;
        min-width: 80px;
    }

    .shared-source-menu .ivu-dropdown-item {
        font-size: 12px !important;
    }
</style>