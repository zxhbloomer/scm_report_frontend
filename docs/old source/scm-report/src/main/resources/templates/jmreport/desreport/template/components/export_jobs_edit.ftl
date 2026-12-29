<script type="text/x-template" id="export-jobs-edit-template">
    <div>
        <Modal
                :loading="loading"
                width="60%"
                v-model="show"
                :title="moduleTitle"
                :closable="true"
                @on-visible-change="handleVisibleChange"
        >
            <span class="export-edit-body">
                <span>
                    <i-form ref="exportJobForm" :model="data" :label-width="90" inline :rules="dataFormRules">
                        <Row span="24">
                            <form-item label="任务名称" prop="name">
                                <i-input placeholder="请填写任务名称" v-model="data.name" style="width: 190px;"></i-input>
                            </form-item>
                            <form-item label="执行频率" prop="execInterval">
                                <div class="ivu-input-wrapper ivu-input-wrapper-default ivu-input-type-text" style="width: 190px; margin-right: 10px;">
                                    <input placeholder="请输入Cron表达式" id="cron" v-model="data.execInterval" @blur="handleCronBlur"  class="ivu-input ivu-input-default" />
                                </div>
                                <Dropdown trigger="click" @on-click="handleCommonCronClick">
                                    <a href="javascript:void(0)" style="color:#2d8cf0">
                                        常用Cron表达式
                                        <Icon type="ios-arrow-down"></Icon>
                                    </a>
                                    <template #list>
                                        <DropdownMenu>
                                            <DropdownItem name="0 0/1 * * * ?">每1分钟执行</DropdownItem>
                                            <DropdownItem name="0 0/5 * * * ?">每5分钟执行</DropdownItem>
                                            <DropdownItem name="0 0 1 * * ?">每天凌晨1点执行</DropdownItem>
                                            <DropdownItem name="0 0 1 ? * 6">每周六凌晨1点执行</DropdownItem>
                                            <DropdownItem name="0 15 10 ? * 1-5">周一至周五的上午10:15触发</DropdownItem>
                                            <DropdownItem name="0 0 1 1 * ?">每月1号凌晨1点执行一次</DropdownItem>
                                            <DropdownItem name="0 0 0,6,12 * * ?">每天的0点、12点各执行一次</DropdownItem>
                                            <DropdownItem name="customCron" >自定义</DropdownItem>
                                        </DropdownMenu>
                                    </template>
                                </Dropdown>
                            </form-item>
                        </Row>
                        <Row span="24">
                            <form-item label="开始时间" prop="beginTime">
                                <DatePicker v-model="data.beginTime" type="datetime" format="yyyy-MM-dd HH:mm" placeholder="请填写开始时间"></DatePicker>
                            </form-item>
                            <form-item label="结束时间" prop="endTime">
                                <DatePicker v-model="data.endTime" type="datetime" format="yyyy-MM-dd HH:mm" placeholder="请填写结束时间"></DatePicker>
                            </form-item>
                        </Row>
                        <Row span="24">
                            <form-item label="邮件通知" prop="emailSend">
                                <i-switch v-model="data.emailSend"></i-switch>
                            </form-item>
                            <form-item v-if="data.emailSend" label="收件人" prop="receiverEmail">
                                <Input v-model="data.receiverEmail" placeholder="填写接收邮箱"  style="width:600px"></Input>
                            </form-item>
                        </Row>
                        <Row span="24">
                            <form-item label="同步网盘" prop="isSyncFile">
                                <template slot="label">
                                    同步网盘
                                    <Tooltip  content="将导出的报表同步到配置的网盘上(uploadType必须是aliOSS或minio)" max-width="300" class="jimu-tooltip"><Icon size="14" type="ios-help-circle-outline"/></Tooltip>
                                </template>
                                <i-switch v-model="data.isSyncFile"></i-switch>
                            </form-item>
                            <form-item v-if="data.isSyncFile" label="同步目录" prop="fileSyncPath">
                                <Input v-model="data.fileSyncPath" placeholder="请填写目录"  style="width:600px"></Input>
                            </form-item>
                        </Row>
                        <form-item label="导出报表" prop="exportReports" >
                            <template>
                                <div>
                                    <i-button size="small" href="javascript:void(0)" @click="handleAddReport" type="primary">
                                        新增
                                    </i-button>
                                </div>
                            </template>
                        </form-item>
                        <div>
                            <i-table
                                    size="small"
                                    height="240"
                                    style="margin-top: 10px"
                                    :columns="exportReportCols"
                                    :data="data.exportReports">
                                <template slot-scope="{ row, index }" slot="action">
                                    <a @click="handleEditReport(row)" style="color:#696969">
                                        编辑
                                    </a>
                                    <Divider type="vertical"></Divider>
                                    <Poptip confirm title="确定要删除吗?" transfer @on-ok="handleRemoveReport(row)" placement="bottom">
                                        <a style="margin-left: 4px;color:#696969">
                                            删除
                                        </a>
                                    </Poptip>
                                </template>
                            </i-table>
                        </div>
                    </i-form>
                </span>
            </span>
            <template #footer>
                <i-button href="javascript:void(0)" @click="handleClose" >
                    取消
                </i-button>
                <i-button href="javascript:void(0)" @click="handleSave" type="primary">
                    保存
                </i-button>
            </template>
        </Modal>
        <Modal
               width="35%"
               v-model="addReportShow"
               :loading="addReportLoading"
               @on-ok="handleAddReportSave"
               title="选择报表">
            <i-form ref="chooseReportForm" :label-width="80" :model="exportReport" :rules="chooseReportFormRules" >
                <form-item label="选择报表" prop="reportId" >
                    <i-select clearable v-model="exportReport.reportId" filterable>
                        <i-option v-for="item in reportDataOptions" placeholder="请选择报表" :value="item.id" :key="item.id">{{ item.name }}</i-option>
                    </i-select>
                </form-item>
                <form-item label="导出类型" prop="exportType" >
                    <RadioGroup v-model="exportReport.exportType">
                        <Radio label="EXCEL"></Radio>
                        <Radio label="PDF"></Radio>
                    </RadioGroup>
                </form-item>
                <form-item label="参数设置" prop="params" >
                    <template>
                        <i-button type="primary" size="small" @click="handleAddParam()">添加</i-button>
                        <i-button type="primary" size="small" @click="handlerRemoveParam" v-if="selectParamTables.length>0">删除</i-button>
                    </template>
                </form-item>
                <i-table
                        style="margin-top: 10px"
                        ref="paramTable"
                        size="small"
                        @on-select="selectParam"
                        @on-select-all="selectParamAll"
                        @on-select-all-cancel="cancelParamAll"
                        @on-select-cancel="cancelParam"
                        :columns="reportParamsCols"
                        :data="exportReport.params"
                        stripe>
                </i-table>
            </i-form>
        </Modal>
        <span class="cronModal">
        <Modal v-model="cronShow"
               closable="false"
               footer-hide="true"
               :closable="false"
               mask="false"
               class = "cronModal"
        >
            <div id = "customCron"></div>
        </Modal>
        </span>
    </div>
</script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/cdn/layui/layui.js?${CACHE_VERSION}"></script>
<script>
    layui.config({
        base: "${base}${customPrePath}/jmreport/desreport_/cdn/layui_exts/",
    }).extend({
        cron: "cron/cron",
    })
    const validateCron = (rule, value, callback) => {
        if (value === '') {
            callback(new Error('请输入执行频率'));
        } else if (!simpleCronValidation(value)) {
            callback(new Error('请输入正确的CRON表达式'));
        } else {
            callback();
        }
    };

    function simpleCronValidation(cronExpression) {
        let fields = cronExpression.split(' ');
        fields = fields.filter(item => item || item.length > 0)
        if (fields.length < 5 || fields.length > 6) {
            return false;
        }

        const minutePattern = /^(\*|[0-5]?[0-9])(-([0-5]?[0-9]))?(\/([1-9][0-9]*))?$/;
        const hourPattern = /^(\*|[01]?[0-9]|2[0-3])(-([01]?[0-9]|2[0-3]))?(\/([1-9][0-9]*))?$/;
        const dayPattern = /^(\*|[1-9]|[12][0-9]|3[01])(-([1-9]|[12][0-9]|3[01]))?(\/([1-9][0-9]*))?$/;
        const monthPattern = /^(\*|1[0-2]|0?[1-9])(-([1[0-2]|0?[1-9]))?(\/([1-9][0-9]*))?$/;
        const weekdayPattern = /^(\*|[0-6])(-([0-6]))?(\/([1-9][0-9]*))?$/;

        return minutePattern.test(fields[0]) &&
            hourPattern.test(fields[1]) &&
            dayPattern.test(fields[2]) &&
            monthPattern.test(fields[3]) &&
            weekdayPattern.test(fields[4]);
    }
    Vue.component('j-export-jobs-edit', {
        template: '#export-jobs-edit-template',
        props: {
            id: {
                type: String,
                required: false,
                default: null
            }
        },
        data() {
            return {
                page: { //分页参数
                    page: 1,
                    size: 10,
                    total: 0,
                },
                loading: true,
                show: true,
                moduleTitle: "新增定时",
                dataFormRules:{
                    name:[
                        { required: true, message: '任务名称不能为空', trigger: 'blur' }
                    ],
                    execInterval:[
                        { required: true, message: '执行频率不能为空', trigger: 'blur' },
                        { validator: validateCron, trigger: 'blur' }
                    ],
                    receiverEmail:[
                        { required: true, message: '接收邮件不能为空', trigger: 'blur' }
                    ],
                    fileSyncPath:[
                        { required: true, message: '网盘目录不能为空', trigger: 'blur' }
                    ],
                },
                data:{
                    id:'',
                    name: "",
                    beginTime: '',
                    execInterval: '0 0/5 * * * ?',
                    endTime: '',
                    exportReports: [],
                    emailSend: false,
                    receiverEmail: "",
                    isSyncFile: false,
                    fileSyncPath: "/"
                },
                exportReportCols:[
                    {
                        title: '报表名称',
                        key: 'name',
                        align: 'center',
                        width: 250,
                    },
                    {
                        title: '导出类型',
                        key: 'exportType',
                        minWidth: 200,
                        align: 'center',
                    },
                    {
                        title: '参数',
                        key: 'params',
                        minWidth: 200,
                        align: 'center',
                    },
                    {
                        title: '操作',
                        width: 200,
                        align: 'center',
                        slot: 'action',
                    }
                ],
                addReportShow:false,
                addReportLoading:true,
                reportDataOptions:[],
                reportParamsCols:[
                    {
                        type: 'selection',
                        width: 40,
                        align: 'center'
                    },
                    {
                        title: '参数名称',
                        key: 'paramName',
                        align: 'center',
                        render: (h, params) => {
                            return this.renderParamsInput(h, params, 'paramName', 'exportReport')
                        }
                    },
                    {
                        title: '值',
                        key: 'paramValue',
                        align: 'center',
                        render: (h, params) => {
                            return this.renderParamsInput(h, params, 'paramValue', 'exportReport')
                        }
                    },
                ],
                selectParamTables:[],
                exportReport:{
                    reportId:'',
                    exportType:'PDF',
                    params:[]
                },
                chooseReportFormRules: {
                    reportId: [
                        {required: true, message: '请选择报表', trigger: 'blur'}
                    ],
                    exportType: [
                        {required: true, message: '请选择导出类型', trigger: 'blur'}
                    ],
                },
                cronShow: false,
                cronComp:null
            }
        },
        mounted(){
            this.loadData();
        },
        methods: {
            loadData() {
                if(this.id) {
                    $http.get({
                        url: api.getExportJob,
                        data: {
                            id: this.id
                        },
                        success: (result) => {
                            if (result) {
                                this.data.id = result.id;
                                this.data.name = result.name;
                                this.data.beginTime = result.beginTime;
                                this.data.execInterval = result.execInterval;
                                this.data.endTime = result.endTime;
                                this.data.receiverEmail = result.receiverEmail;
                                if (result.receiverEmail && result.receiverEmail.length > 0) {
                                    this.data.emailSend = true;
                                }
                                this.data.fileSyncPath = result.fileSyncPath
                                if(result.fileSyncPath && result.fileSyncPath.length > 0){
                                    this.data.isSyncFile = true;
                                }
                                this.data.exportReports = JSON.parse(result.reportConf)
                                if (!this.data.exportReports) {
                                    this.data.exportReports = []
                                }
                            }else{
                                this.$Message.error("数据查询失败")
                            }
                        }
                    })
                } else {
                    this.data = {
                        id:'',
                            name: "",
                            beginTime: '',
                            execInterval: '0 0/5 * * * ?',
                            endTime: '',
                            exportReports: [],
                            emailSend: false,
                            receiverEmail: "",
                            isSyncFile: false,
                            fileSyncPath: "/"
                    };
                }
                $http.get({
                    url: api.getReportByUser,
                    data:{reportId:""},
                    success: (result) => {
                        this.reportDataOptions = result.filter(report => report.submitForm !== 1)
                    }
                })
            },
            /**
             * 初始化cron控件
             * @param defaultVal
             */
            initCronComp(defaultVal){
                if(this.cronComp){
                    return;
                }
                let that = this;
                layui.use(["cron"], function () {
                    that.cronComp = layui.cron.render({
                        elem: "#customCron", // 绑定元素
                        // run: "../static/json/run.json", // 获取最近运行时间的接口
                        value: '',
                        isInitValue: false,
                        // updateElValue: false,
                        position: "static",
                        btns: ['confirm'],
                        done: function (cronStr) {
                            that.data.execInterval = cronStr
                            that.cronShow = false;
                        },
                    });
                });
            },
            handleCommonCronClick(cronVal){
                if (cronVal === "customCron") {
                    this.cronShow = true;
                    this.initCronComp()
                } else {
                    this.data.execInterval = cronVal
                }
            },
            /**
             * 关闭事件
             */
            handleClose() {
                this.$emit('close', {})
            },
            /**
             * 保存事件
             */
            handleSave() {
                if(!this.data.exportReports || this.data.exportReports.length < 1){
                    this.$Message.error("请选择要导出的报表");
                    return;
                }
                this.$refs["exportJobForm"].validate((valid) => {
                    if (valid) {
                        let tempData = JSON.parse(JSON.stringify(this.data))
                        tempData.reportConf = JSON.stringify(tempData.exportReports)
                        if (tempData.beginTime) {
                            tempData.beginTime = dayjs(tempData.beginTime).format('YYYY-MM-DD HH:mm:ss')
                        }
                        if (tempData.endTime) {
                            tempData.endTime = dayjs(tempData.endTime).format('YYYY-MM-DD HH:mm:ss')
                        }
                        if(tempData.emailSend === false){
                            tempData.receiverEmail = "";
                        }
                        if(tempData.isSyncFile === false){
                            tempData.fileSyncPath = "";
                        }
                        $http.post({
                            url: api.saveExportJob,
                            data: tempData,
                            contentType: 'json',
                            success: (result) => {
                                this.$emit('save', this.data)
                            },
                        })
                    }else{
                        setTimeout(() => {
                            this.loading = false
                            this.$nextTick(() => {
                                this.loading = true
                            })
                        }, 500)
                        return;
                    }
                });
            },
            renderParamsInput(h, params, field, tabIndex) {
                return h('i-input', {
                    props: {
                        "size":"small",
                        type: 'text',
                        value: this[tabIndex].params[params.index][field]
                    },
                    on: {
                        'on-change': (event) => {
                            this[tabIndex].params[params.index][field] = event.target.value;
                        }
                    },
                })
            },
            /**
             * cron输入框,失焦事件
             */
            handleCronBlur() {
                if (!this.data.execInterval) {
                    this.data.execInterval = "0 0/5 * * * ?";
                }
            },
            /**
             * 新增报表按钮点击
             */
            handleAddReport(){
                this.exportReport = {
                    reportId:'',
                    exportType:'PDF',
                    params:[]
                }
                this.addReportShow = true;
            },
            /**
             * 编辑报表
             * @param row
             */
            handleEditReport(row){
                this.exportReport = {
                    tableIndex:row.tableIndex,
                    reportId:row.reportId,
                    exportType:row.exportType,
                    params:[]
                }
                if(!this.exportReport.exportType){
                    this.exportReport.exportType = "PDF"
                }
                if (row.params && Object.keys(row.params).length > 0) {
                    Object.keys(row.params).forEach(key => {
                        this.handleAddParam(key,row.params[key]);
                    });
                }
                this.addReportShow = true;
            },
            /**
             * 删除报表
             * @param row
             */
            handleRemoveReport(row){
                const ix = this.data.exportReports.findIndex(item => item.tableIndex === row.tableIndex);
                this.data.exportReports.splice(ix, 1)
            },
            /**
             * 参数表格:选择
             * @param selection
             * @param row
             */
            selectParam(selection,row){
                this.selectParamTables=[...this.selectParamTables,{"tableIndex":row.tableIndex,"id":row.id}];
            },
            /**
             * 参数表格:取消选择
             * @param selection
             * @param row
             */
            cancelParam(selection,row){
                this.selectParamTables = this.selectParamTables.filter(item=>item.tableIndex!=row.tableIndex);
            },
            /**
             * 参数表格:全选
             */
            selectParamAll(){
                this.selectParamTables = this.exportReport.params.map(item=>
                {
                    return {"tableIndex":item.tableIndex,"id":item.id}
                });
            },
            /**
             * 参数表格:取消全选
             */
            cancelParamAll(){
                this.selectParamTables = [];
            },
            /**
             * 新增参数
             */
            handleAddParam(paramName,paramValue){
                let indexArr = this.exportReport.params.map(item=>item.tableIndex);
                if(indexArr.length==0){
                    indexArr=[0];
                }
                this.selectParamTables = [];
                this.exportReport.params=[...this.exportReport.params,{
                    'paramName':paramName || "",
                    'paramValue':paramValue || "",
                    'tableIndex':Math.max(...indexArr)+1
                }];
            },
            /**
             * 删除报表参数.
             */
            handlerRemoveParam() {
                let tableIndexArr = this.selectParamTables.map(item => item.tableIndex);
                this.exportReport.params = this.exportReport.params.filter(item => !tableIndexArr.includes(item.tableIndex));
                this.selectParamTables = [];
            },
            /**
             * 保存事件
             */
            handleAddReportSave(){
                this.$refs["chooseReportForm"].validate((valid) => {
                    if (valid) {
                        if (this.exportReport && this.exportReport.reportId) {
                            let filtersDatas = this.reportDataOptions.filter(value => value.id === this.exportReport.reportId);
                            let exportReportTemp = JSON.parse(JSON.stringify(this.exportReport))
                            if (exportReportTemp.params && exportReportTemp.params.length > 0) {
                                exportReportTemp.params = exportReportTemp.params.reduce((acc, item) => {
                                    if (item.paramName) {
                                        acc[item.paramName] = item.paramValue;
                                    }
                                    return acc;
                                }, {});
                            }else{
                                exportReportTemp.params = {}
                            }
                            exportReportTemp = {
                                ...exportReportTemp,
                                "name": filtersDatas[0].name
                            }

                            if (this.exportReport.tableIndex) {
                                const ix = this.data.exportReports.findIndex(item => item.tableIndex === this.exportReport.tableIndex);
                                this.$set(this.data.exportReports, ix, exportReportTemp)
                            } else {
                                let indexArr = this.data.exportReports.map(item => item.tableIndex);
                                if (indexArr.length === 0) {
                                    indexArr = [0];
                                }
                                exportReportTemp["tableIndex"] = Math.max(...indexArr) + 1
                                this.data.exportReports.push(exportReportTemp)
                            }
                            this.addReportShow = false;
                            console.log(this.data.exportReports)
                        }
                    }else{
                        setTimeout(() => {
                            this.addReportLoading = false
                            this.$nextTick(() => {
                                this.addReportLoading = true
                            })
                        }, 500)
                        return;
                    }
                });
            },
            /**
             * 显示状态变更事件
             * @param val
             */
            handleVisibleChange(val){
                this.$emit('visible-change', val)
            },

        }
    })
</script>
<style scoped>
    .cronModal {
        .ivu-modal-body{
            padding: 2px;
        }
    }
</style>