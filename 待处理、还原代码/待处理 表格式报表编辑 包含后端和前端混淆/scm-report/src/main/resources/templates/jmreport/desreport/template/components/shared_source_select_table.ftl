<script type="text/x-template" id="shared-source-select-table-template">
  <div>
      <#--共享数据集-->
    <Modal v-if="sharedSourceShow" :loading="loading" v-model="sharedSourceShow" title="选择共享数据集" :width="800"
           @on-ok="sharedSourceOk"
           @on-cancel="sharedSourceCancel">
      <div style="padding: 10px 10px">
        <i-input size="small" v-model="name" @keyup.enter.native="loadData" placeholder="回车搜索数据集"
                 style="width: 200px"></i-input>
        <i-table
                size="small"
                style="margin-top: 10px"
                border
                :columns="shareColumns"
                :data="dataSource"
                @on-row-click="tableClick">
        </i-table>
        <Page
                :total="page.total"
                show-total
                show-elevator
                :page-size="page.size"
                show-sizer
                @on-change="handleCurrentChange"
                @on-page-size-change="handleSizeChange"
                size="small"
                style="text-align: center;margin-top: 20px">
        </Page>
      </div>
    </Modal>
  </div>
</script>
<script>
    Vue.component('j-shared-source-select-table', {
        template: '#shared-source-select-table-template',
        data() {
            return {
                page: {
                    //分页参数
                    page: 1,
                    size: 10,
                    total: 0,
                },
                dataSource: [],
                sharedSourceShow: false,
                loading: true,
                shareColumns: [
                    {
                        title: '选择',
                        width: 70,
                        align: 'center',
                        render: (h, params) => {
                            return h('Radio', {
                                props: {
                                    value: params.row.select
                                },
                                style: {
                                    marginRight: '0'
                                },
                                on: {
                                    'on-change': () => {
                                        this.selectRowKey = params.row.id
                                        // 每次选中下一条数据时将每一条数据设为false
                                        this.dataSource.forEach(items => {
                                            this.$set(items, 'select', false)
                                        })
                                        // 当前数据设为已选中状态
                                        this.dataSource[params.index].select = true;
                                    }
                                }
                            })
                        }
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
                    }
                ],
                //选中的key
                selectRowKey: "",
                //是否显示数据源
                showDataSource: false,
                //搜索名称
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
                            result.records.forEach((item) => {
                                if(this.selectRowKey !== item.id){
                                    item.select = false;
                                }else{
                                    item.select = true;
                                }
                            })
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
             * 航电机设置选中状态
             *
             * @param row
             */
            tableClick(row) {
                // 每次选中下一条数据时将每一条数据设为false
                this.dataSource.forEach(item => {
                    if (item.select) {
                        this.$set(item, 'select', false)
                    }
                    if (item.id === row.id) {
                        this.$set(item, 'select', true);
                    }
                })
                this.selectRowKey = row.id;
            },
            /**
             * 分享数据源选择ok
             */
            sharedSourceOk() {
                if (!this.selectRowKey) {
                    this.$Message.warning("请选择数据源！");
                    this.dateSourceLoading();
                    return;
                }
                //保存
                $http.post({
                    url: api.linkJmReportShareDb,
                    contentType: 'json',
                    data: JSON.stringify({jimuReportId: excel_config_id, jimuSharedSourceId: this.selectRowKey}),
                    success: (res) => {
                        this.$emit('ok', true)
                        this.loading = false;
                        this.sharedSourceShow = false;
                    },
                    fail: (result) => {
                        this.dateSourceLoading();
                    }
                })
            },
            /**
             * 分享数据取消选择
             */
            sharedSourceCancel() {
                this.loading = false;
                this.sharedSourceShow = false;
                this.$emit('ok', false)
            },
            /**
             * 初始化table
             */
            initTable() {
                this.sharedSourceShow = true;
                this.loadData();
            },
            //关闭弹窗loading
            dateSourceLoading() {
                setTimeout(() => {
                    this.loading = false
                    this.$nextTick(() => {
                        this.loading = true
                    })
                }, 200)
            },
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