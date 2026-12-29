<script type="text/x-template" id="export-job-logs-template">
    <div>
        <Modal
                width="70%"
                v-model="show"
                title="导出记录"
                :closable="true"
                @on-visible-change="handleVisibleChange"
        >
            <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 30px">
                <dive></dive>
                <div class="page">
                    <Page
                            :total="page.total"
                            show-total
                            show-elevator
                            :page-size="page.size"
                            :page-size-opts="[5,10,15,20]"
                            show-sizer
                            @on-change="handleCurrentChange"
                            @on-page-size-change="handleSizeChange"
                            size="small">
                    </Page>
                </div>
                <div></div>
            </div>
            <div style="padding: 10px 10px" >
                <i-table size="small" style="margin-top: 10px"
                         :border="exportLogsData.length > 0"
                         :columns="exportColumns"
                         max-height="480"
                         :data="exportLogsData">
                    <template slot-scope="{ row, index }" slot="action">
                        <a class="opt-list-show" @click="handleDownloadExportLog(row)" target="_blank" v-if="row.status === 'success'">
                            下载
                        </a>
                        <Divider type="vertical" v-if="row.status === 'success'"></Divider>
                        <a class="opt-list-show" @click="handleDeleteExportLog(row)" target="_blank" v-if="row.status !== 'doing'">
                            删除
                        </a>
                    </template>
                </i-table>
            </div>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-export-job-logs', {
        template: '#export-job-logs-template',
        props: {
            id: {
                type: String,
                required: true,
                default: null
            }
        },
        data() {
            return {
                show: true,
                page: { //分页参数
                    page: 1,
                    size: 5,
                    total: 0,
                },
                // 定时导出计划数据
                exportLogsData: [],
                //导出记录的列
                exportColumns: [
                    {
                        title: '批次编号',
                        key: 'batchNo',
                        align: 'center',
                        className: 'table-background'
                    },
                    {
                        title: '导出来源',
                        key: 'exportFrom',
                        align: 'center',
                        className: 'table-background',
                        render: (h,params)=>{
                            let channel = "接口"
                            if(params.row.exportFrom==='job'){
                                channel = "定时导出"
                            }
                            return h('div', channel)
                        }
                    },
                    {
                        title: '导出渠道',
                        key: 'exportChannel',
                        align: 'center',
                        className: 'table-background',
                        render: (h,params)=>{
                            let channel = "脚本导出"
                            if(params.row.exportChannel==='plugin'){
                                channel = "插件导出"
                            }
                            return h('div', channel)
                        }
                    },
                    {
                        title: '状态',
                        key: 'status',
                        align: 'center',
                        className: 'table-background',
                        render: (h,params)=>{
                            let status = "导出中"
                            if(params.row.status==='success'){
                                status = "导出成功"
                            }else if(params.row.status==='failed'){
                                status = "导出失败"
                            }
                            return h('div', status)
                        }
                    },
                    {
                        title: '开始时间',
                        key: 'createTime',
                        align: 'center',
                        className: 'table-background',
                        render: (h,params)=>{
                            return h('div',
                                dayjs(params.row.createTime).format('YYYY-MM-DD HH:mm')
                            )
                        }
                    },
                    {
                        title: '结束时间',
                        key: 'updateTime',
                        align: 'center',
                        className: 'table-background',
                        render: (h,params)=>{
                            return h('div',
                                dayjs(params.row.createTime).format('YYYY-MM-DD HH:mm')
                            )
                        }
                    },
                    {
                        title: '操作',
                        width: 120,
                        align: 'center',
                        slot: 'action',
                        className: 'table-background'
                    }
                ],
            }
        },
        created(){
            this.loadData();
        },
        methods: {
            loadData() {
                $http.get({
                    url: api.getPageAutoExportLog,
                    data: {
                        pageSize: this.page.size,
                        pageNo: this.page.page,
                        fromId: this.id,
                        token: this.token
                    },
                    success: (result) => {
                        if (result && result.records) {
                            this.page.total = result.total;
                            this.exportLogsData = result.records;
                        } else {
                            this.exportLogsData = [];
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
            handleVisibleChange(val){
                this.$emit('visible-change', val)
            },
            handleDeleteExportLog: function(item){
                if(!item || !item.id){
                    return;
                }
                $http.confirm({
                    title:'删除记录',
                    content:'是否确认删除?',
                    url:api.deleteExportLog,
                    data:{
                        id:item.id,
                        token:this.token
                    },
                    success:(result)=>{
                        this.loadData();
                    }
                },this);
            },
            handleDownloadExportLog(row){
                if(!row || !row.batchNo){
                    return;
                }
                window.open(api.downloadExportLog(row.batchNo))
            },
        }
    })
</script>
<style scoped>
</style>