<script type="text/x-template" id="submit-setting">
<div>
    <Modal title="填报数据源设置"
           :loading="loading"
           v-model="visible"
           width="800"
           @on-cancel="close"
           @on-ok="saveData" class="jm-submit-setting">
        <div>
            <i-form ref="handlerForm" :model="formData" :rules="formDataValidate" inline :label-width="100">
                <Row span="24">
                    <i-col span="12" >
                        <form-item prop="name" label="名称：">
                            <i-input v-model="formData.name"  type="text" style="width: 230px" >
                            </i-input>
                        </form-item>
                    </i-col>
                    <i-col span="10"  v-if="showMainSet">
                        <form-item prop="name" label="主数据集：">
                            <i-switch @on-change="onIsMainChange" v-model="formData.isMain" size="small" />
                        </form-item>
                    </i-col>
                </Row>
                <template v-if="formData.type==='java'">
                    <Row style="margin-top:10px;">
                        <i-col span="24">
                            <form-item prop="javaType" label="类型：">
                                <RadioGroup v-model="formData.javaType">
                                    <Radio label="spring-key"></Radio>
                                    <Radio label="java-class"></Radio>
                                </RadioGroup>
                            </form-item>
                        </i-col>
                    </Row>
                    <Row style="margin-top: 10px;">
                        <i-col span="24" >
                            <form-item prop="javaValue" label="值：">
                                <i-input v-model="formData.javaValue" type="text" style="width: 610px"/>
                            </form-item>
<#--                            <Tooltip :transfer="true" content="java处理器文档" placement="top">-->
<#--                                <a class="jimu-table-tip help-color" href="https://help.jeecg.com/jimureport/submit/handler.html#java%E5%A4%84%E7%90%86%E5%99%A8" target="_blank" style="font-size: 14px;"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>-->
<#--                            </Tooltip>-->
                        </i-col>
                    </Row>
                </template>
                <template v-if="formData.type==='api'">
                    <Row style="margin-top: 10px;">
                        <i-col span="24" >
                            <form-item prop="apiUrl" label="Api地址：">
                                <i-input v-model="formData.apiUrl" type="text" style="width: 610px"/>
                            </form-item>
<#--                            <Tooltip :transfer="true" content="java处理器文档" placement="top">-->
<#--                                <a class="jimu-table-tip help-color" href="https://help.jeecg.com/jimureport/submit/handler.html#api%E5%A4%84%E7%90%86%E5%99%A8" target="_blank" style="font-size: 14px;"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>-->
<#--                            </Tooltip>-->
                        </i-col>
                    </Row>
                </template>
                <template v-if="formData.type==='sql'">
                    <Row style="margin-top:10px;">
                        <i-col span="12">
                            <form-item prop="dbSource" label="数据源：">
                                <i-select @on-change="onDbSourceChange"
                                          filterable :model="formData.dbSource" v-model="formData.dbSource"
                                          clearable style="width:230px;" >
                                    <i-option v-for="item in dbSourceOptions" :value="item.id">{{ item.name }}</i-option>
                                </i-select>
                            </form-item>
                        </i-col>
                        <i-col span="10">
                            <form-item prop="dbTable" label="数据库表：">
                                <i-select @on-change="onDbTableChange"
                                        v-model="formData.dbTable"
                                        filterable clearable :disabled="formData.dbSource===''"
                                        :remote-method="queryDbTableName" @on-clear="queryDbTableName"
                                        :loading="dbTableListLoading" style="width: 230px">
                                    <i-option v-for="(option, index) in dbTableOptions" :value="option.name" >{{option.name}}</i-option>
                                </i-select>
                            </form-item>
                        </i-col>
                    </Row>
                    <Row style="margin-top:10px;">
                        <i-col :span="12">
                            <form-item prop="idField" label="主键字段：">
                                <i-select v-model="formData.idField"
                                          filterable clearable :disabled="formData.dbTable===''"
                                          :loading="dbTableListLoading" style="width: 230px">
                                    <i-option v-for="(option, index) in dbTableFieldsOptions" :value="option.COLUMN_NAME" >{{option.COLUMN_NAME}}</i-option>
                                </i-select>
                            </form-item>
                        </i-col>
                        <i-col :span="6">
                            <form-item prop="idStrategy" label="主键策略：">
                                <i-select v-model="formData.idStrategy" :disabled="formData.dbTable===''" style="width: 230px">
                                    <i-option value="ASSIGN_UUID" >UUID</i-option>
                                    <i-option value="ASSIGN_ID" >雪花</i-option>
                                    <i-option value="ATOMIC" >自增</i-option>
                                </i-select>
                            </form-item>
                        </i-col>
                    </Row>
                    <Row v-if="formData.isMain===false" >
                        <i-col span="12">
                            <form-item  prop="fkField" label="外键字段：">
                                <i-select v-model="formData.fkField"
                                          filterable clearable :disabled="formData.dbTable===''"
                                          :loading="dbTableListLoading" style="width: 230px">
                                    <i-option v-for="(option, index) in dbTableFieldsOptions" :value="option.COLUMN_NAME" >{{option.COLUMN_NAME}}</i-option>
                                </i-select>
                            </form-item>
                        </i-col>
                        <i-col span="11">
                            <Alert show-icon>存储主数据集的id；不设置将使用id作为外键。</Alert>
                        </i-col>
                    </Row>
                </template>
            </i-form>
        </div>
    </Modal>
</div>
</script>

<script>
    Vue.component('j-submit-setting', {
        template: '#submit-setting',
        props: {
            settings: {
                type: Object,
                required: false,
                default: () => {
                }
            },
            hadMain:{
                type: Boolean,
                required: false,
                default: false
            }
        },
        data(){
            return {
                visible: true,
                // 加载中标识
                loading: true,
                // 是否编辑
                isEdit: false,
                // 显示是否主数据集
                showMainSet: false,
                // 填报设置对象
                formData: {
                    type: 'java',
                    code: "",
                    name: "",
                    isMain: false,
                    javaType: "spring-key",
                    javaValue: "",
                    dbSource:"",
                    dbTable:"",
                    idField:"",
                    idStrategy:"ASSIGN_ID",
                    fkField:"",
                    apiUrl:""
                },
                // 数据源选项
                dbSourceOptions:[],
                // 数据表选项--
                dbTableOptions:[],
                dbTableSelectDisabled:true,
                dbTableListLoading: false,
                // 字段选项列表
                dbTableFieldsOptions:[],
                // 表单验证
                formDataValidate:{
                    name:[
                        { required: true, message: '名称不能为空', trigger: 'blur' }
                    ],
                    javaValue:[
                        { required: true, message: '请输入spring-key或者java-class', trigger: 'blur' }
                    ],
                    apiUrl:[
                        { required: true, message: '请输入接口地址', trigger: 'blur' }
                    ],
                    idField:[
                        { required: true, message: '请选择主键', trigger: 'blur' }
                    ],
                    dbTable:[
                        { required: true, message: '请选择数据表', trigger: 'blur' }
                    ],
                    idStrategy:[
                        { required: true, message: '请选择主键策略', trigger: 'blur' }
                    ],
                },
            }
        },
        created(){
            // 初始化数据源
            this.initDataSource();
            // 初始化数据
            this.initFormData();
            this.showMainSet = this.hadMain===false || this.formData.isMain
            if(this.showMainSet && !this.isEdit){
                this.formData.isMain = true
            }
            // 展示弹窗
            this.visible = true;
        },
        methods: {
            close(){
                this.$emit('close')
            },
            /**
             * 初始化数据
             */
            initFormData(){
                // debugger
                Object.assign(this.formData, this.settings);
                if (!this.formData.code) {
                    // 新增
                    console.log("handler type = " + this.formData.type)
                    if (this.formData.type === 'java') {
                        this.formData.javaType = "spring-key";
                        this.formData.javaValue = "";
                    } else if (this.formData.type === 'api') {
                        this.formData.apiUrl = "";
                    } else if (this.formData.type === 'sql') {
                        this.formData.dbSource = "";
                        this.formData.dbTable = "";
                        this.formData.idField = "";
                        this.formData.fkField = "";
                        this.formData.idStrategy = "ASSIGN_ID";
                    }
                    this.formData.code = this.genCode();
                    this.isEdit = false;
                } else {
                    // 编辑
                    this.isEdit = true;
                    if(this.settings) {
                        if (this.formData.type === 'sql') {
                            this.doQueryDbTableName(this.formData.dbTable);
                            if(this.formData.dbTable){
                                this.onDbTableChange(this.formData.dbTable);
                            }
                        }
                    }
                }
            },
            /**
             * 生成随机code
             * @returns {string}
             */
            genCode(){
                // 生成6位随机字符串
                const randomString = Math.random().toString(36).substring(2, 8).toUpperCase();

                // 获取当前时间戳
                const timestamp = Date.now();

                // 组合随机字符串和时间戳
                return randomString + timestamp;
            },
            /**
             * 初始化数据源
             */
            initDataSource(){
                $http.get({url:api.initDataSource,success:(result)=>{
                        let reportResult = result;
                        if(!reportResult){
                            return;
                        }
                        this.dbSourceOptions = reportResult
                    }});
            },
            /**
             * 数据源变更事件
             * @param item
             */
            onDbSourceChange(item) {
                console.log(item);
                if (!item) {
                    this.formData.dbTable = "";
                }
                this.doQueryDbTableName();
            },
            /**
             * 查询数据库表
             * @param query
             */
            queryDbTableName(query) {
                let dbSource = this.formData.dbSource;
                if(!dbSource){
                    this.dbTableOptions=[];
                    return;
                }
                clearTimeout(this.queryTableNameTimer)
                this.queryTableNameTimer = setTimeout(() => {
                    this.loading1 = true;
                    //请求接口
                    this.doQueryDbTableName(query)
                }, 500)
            },
            /**
             * 调用查询数据库表接口
             * @param query
             */
            doQueryDbTableName(query){
                let param={}
                param.dbSource=this.formData.dbSource
                param.pageNo=1
                param.pageSize=50
                if(query){
                    param.tableName=query
                }else{
                    param.tableName=""
                }
                this.dbTableListLoading = true
                $http.post({
                    url:api.queryTableName,
                    data:param,
                    success:(result)=>{
                        if(result){
                            this.dbTableOptions=result.pageList
                        }else{
                            this.dbTableOptions=[]
                        }
                        this.dbTableListLoading = false
                    },
                    fail:(error)=>{
                        this.dbTableListLoading = false
                    }
                })
            },
            /**
             * 数据库表修改事件
             * @param tableName
             */
            onDbTableChange(tableName){
                // TODO 查询字段
                let param={}
                param.dbSource=this.formData.dbSource
                if(tableName){
                    param.tableName=tableName
                }else if(this.formData.tableName){
                    param.tableName=this.formData.tableName
                }else{
                    return;
                }
                $http.post({
                    url:api.queryTableFields,
                    data:param,
                    success:(result)=>{
                        // TODO 设置字段缓存
                        if(result){
                            this.dbTableFieldsOptions=result
                        }else{
                            this.dbTableFieldsOptions=[]
                        }
                    }
                })
            },
            /**
             * 是否主数据集变更事件
             * @param isMain
             */
            onIsMainChange(isMain){
                if(isMain){
                    this.formData.fkField=''
                }else{
                    this.formData.fkField = this.settings.fkField
                }
            },
            /**
             * 保存数据
             */
            saveData(){
                this.$refs.handlerForm.validate((valid)=> {
                    if (valid) {
                        let result = {
                            type: this.formData.type,
                            code: this.formData.code,
                            name: this.formData.name,
                            isMain: this.formData.isMain,
                            isEdit: this.isEdit
                        };
                        if(this.formData.type==='java'){
                            result.javaType = this.formData.javaType;
                            result.javaValue = this.formData.javaValue;
                            this.validateJava().then(msg=>{
                                this.$emit('save', result)
                            }).catch(msg=>{
                                setTimeout(() => {
                                    this.loading = false
                                    this.$nextTick(() => {
                                        this.loading = true
                                    })
                                }, 500)
                            })
                        }else if (this.formData.type==='api'){
                            result.apiUrl = this.formData.apiUrl;
                            this.$emit('save', result)
                        }else if (this.formData.type==='sql'){
                            result.dbSource = this.formData.dbSource;
                            result.dbTable = this.formData.dbTable;
                            result.idField = this.formData.idField;
                            result.idStrategy = this.formData.idStrategy;
                            result.fkField = this.formData.fkField;
                            this.$emit('save', result)
                        }
                    }
                    setTimeout(() => {
                        this.loading = false
                        this.$nextTick(() => {
                            this.loading = true
                        })
                    }, 500)
                });
            },
            /**
             * 验证javabean是否存在
             * @returns {Promise<unknown>}
             */
            validateJava(){
                let { javaType, javaValue } = this.formData
                let param = {}
                let dataStr = JSON.stringify({
                    'javaType': javaType,
                    'javaValue': javaValue,
                });
                return new Promise((resolve, reject) =>{
                    $http.post({
                        url: api.validateJavaHandler,
                        contentType: 'json',
                        data: dataStr,
                        success:(result)=>{
                            resolve(result.message);
                        },
                        fail:(error)=>{
                            reject(error);
                        }
                    })
                })
            },
        }
    })
</script>

<style scoped>
    .jm-submit-setting{
        .is-list{
            line-height: 32px;
            margin-left: 9px;
        }
        .ivu-alert.ivu-alert-with-icon{
            padding: 8px 21px 8px 38px
        }
    }
</style>