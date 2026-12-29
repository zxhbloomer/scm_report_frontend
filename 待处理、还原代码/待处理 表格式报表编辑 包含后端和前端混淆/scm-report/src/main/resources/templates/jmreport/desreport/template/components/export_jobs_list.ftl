<script type="text/x-template" id="export-jobs-list-template">
    <div>
        <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 30px">
            <div style="display: flex">
                <i-input v-model="name" @keyup.enter.native="loadData"
                         placeholder="输入任务名称，回车搜索"></i-input>
                <i-button href="javascript:void(0)" icon="md-add" @click="addExportJobs" type="primary" style="margin-left: 10px;">
                    新增
                </i-button>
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
                    :columns="exportJobColumns"
                    :data="exportJobs"
                    @on-selection-change="tableSelectChange">
                <template slot-scope="{ row, index }" slot="action">

                    <template v-if="row.status!=0">
                        <a @click="handleUpdateExportJobStatus(row, 0)" style="color:#696969">
                            停止
                        </a>
                    </template>
                    <template v-if="row.status!=1">
                        <a @click="handleEditExportJob(row)" style="color:#696969">
                            编辑
                        </a>
                        <Divider type="vertical"></Divider>
                        <a @click="handleUpdateExportJobStatus(row, 1)" style="color:#696969">
                            启动
                        </a>
                    </template>
                    <Divider type="vertical"></Divider>
                    <Dropdown trigger="click" @on-click="handleRowEvent($event,row)" :transfer="true">
                        <a href="javascript:void(0)" style="color:#696969">
                            更多
                            <Icon type="ios-arrow-down"></Icon>
                        </a>
                        <template #list>
                            <DropdownMenu>
                                <DropdownItem name="runNow">立即执行</DropdownItem>
                                <DropdownItem name="exportLogs">导出记录</DropdownItem>
                                <DropdownItem name="del">删除</DropdownItem>
                            </DropdownMenu>
                        </template>
                    </Dropdown>
                </template>
            </i-table>
        </div>
        <j-export-jobs-edit v-if="editModal.show" :id="editModal.id" @close="handleEditClose" @save="handleEditSave" @visible-change="handleEditModalClose"></j-export-jobs-edit>
        <j-export-job-logs v-if="exportLogModal.show" :id="exportLogModal.id" @visible-change="handleLogsModalClose"></j-export-job-logs>
    </div>
</script>
<script>
    Vue.component('j-export-jobs-list', {
        template: '#export-jobs-list-template',
        data() {
            return {
                page: { //分页参数
                    page: 1,
                    size: 10,
                    total: 0,
                },
                // 定时导出计划数据
                exportJobs: [],
                // 定时导出计划列定义
                exportJobColumns: [
                    {
                        title: '任务名称',
                        key: 'name',
                        align: 'center',
                    },
                    {
                        title: '执行频率',
                        key: 'execInterval',
                        align: 'center',
                    },
                    {
                        title: '开始时间',
                        key: 'beginTime',
                        align: 'center',
                    },
                    {
                        title: '结束时间',
                        key: 'endTime',
                        align: 'center',
                    },
                    {
                        title: '最后执行时间',
                        key: 'lastRunTime',
                        align: 'center',
                    },
                    {
                        title: '状态',
                        key: 'status',
                        align: 'center',
                        render: (h, params) => {
                            let text = "停止"
                            if (params.row.status === 1) {
                                text = "正常"
                            }
                            return h('span', text)
                        }
                    },
                    {
                        title: '操作',
                        width: 220,
                        align: 'center',
                        slot: 'action',
                    }
                ],
                //选中的key
                selectRowKeys: [],
                //右侧高度
                rightHeight: window.innerHeight - 220,
                //搜索名称
                name: '',
                editModal:{
                    show: false,
                    id:null,
                },
                exportLogModal: {
                    show: false,
                    id:null
                }
            }
        },
        created(){
            this.loadData();
        },
        methods: {
            loadData() {
                $http.get({
                    url: api.queryExportJobList,
                    data: {
                        pageSize: this.page.size,
                        pageNo: this.page.page,
                        name: this.name
                    },
                    success: (result) => {
                        if (result && result.records) {
                            this.page.total = result.total;
                            this.exportJobs = result.records;
                        } else {
                            this.exportJobs = [];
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
             * 添加定时
             * @param value
             */
            addExportJobs() {
                this.editModal.id = ""
                this.editModal.show = true;
            },
            /**
             * 编辑弹框关闭事件
             */
            handleEditClose() {
                this.editModal.show = false;
            },
            /**
             * 编辑弹框保存事件
             */
            handleEditSave() {
                this.editModal.show = false;
                this.loadData();
            },
            handleEditModalClose(){
                this.editModal.show = false;
                this.loadData();
            },
            /**
             * 编辑定时
             * @param row
             */
            handleEditExportJob(row) {
                this.editModal.show = true
                this.editModal.id = row.id
            },
            handleDeleteExportJob(row){
                $http.confirm({
                    title:'删除记录',
                    content:'是否确认删除?',
                    url: api.delExportJob,
                    data: {
                        id: row.id,
                        token:this.token
                    },
                    success: (result) => {
                        this.loadData();
                    }
                },this);
            },
            handleUpdateExportJobStatus(row,status){
                let params = {
                    id: row.id,
                    status: status
                }
                $http.post({
                    url: api.updateExportJobStatus,
                    data: params,
                    contentType: 'json',
                    success: (result) => {
                        this.loadData();
                    }
                })
            },
            handleShowLogs(row){
                this.exportLogModal.id = row.id
                this.exportLogModal.show = true;
            },
            /**
             * 立即执行
             */
            handleRunNow(row){
                $http.post({
                    url: api.runJobNow(row.id),
                    data: {},
                    contentType: 'json',
                    success: (result) => {
                        this.loadData();
                    }
                })
            },
            handleLogsModalClose(val){
                this.exportLogModal.show = false
                this.exportLogModal.id = null
            },
            handleRowEvent(name,row){
                if(name === 'runNow'){
                    this.handleRunNow(row)
                }else if(name === 'exportLogs'){
                    this.handleShowLogs(row)
                }else if(name === 'del'){
                    this.handleDeleteExportJob(row)
                }
            }
        }
    })
</script>
<style scoped>
</style>