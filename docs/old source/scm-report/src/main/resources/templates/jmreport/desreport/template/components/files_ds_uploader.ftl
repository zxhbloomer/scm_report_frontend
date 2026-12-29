<script type="text/x-template" id="files-ds-uploader">
<div>
    <Modal title="上传数据文件"
           :loading="loading"
           v-model="visible"
           width="800"
           @on-cancel="close"
           @on-ok="ok" class="jm-files-ds-uploader">
        <div>
            <i-form ref="fileDsUploadForm" :model="formData"
                    :rules="formDataValidate" label-position="top">
                <Row style="margin-top:10px;">
                    <i-col span="24" class="upload-content">
                        <form-item prop="file" label="文件：" style="width: 58%;">
                            <div v-if="uploadedFields.length>0" class="uploaded-files">
                                <span class="file-name">{{uploadedFields[0].fileName}}<span>
                                <Tooltip content="删除" placement="top" transfer style="cursor: pointer;">
                                    <Icon type="ios-trash" @click="deleteFileTable(uploadedFields[0])"></Icon>
                                </Tooltip>
                            </div>
                            <Upload v-else
                                    ref="upload"
                                    type="drag"
                                    :headers = "uploadHeaders"
                                    :show-upload-list="false"
                                    :default-file-list="uploadedFields"
                                    :on-success="handleFileDsUploadSuccess"
                                    :on-exceeded-size="(e)=>handleMaxSize(e,10)"
                                    :format="['csv','xls','xlsx','json']"
                                    :max-size="10240"
                                    accept=".csv,.json,.xls,.xlsx"
                                    :action=" uploadBaseUrl + '/jmreport/source/datasource/files/add' "
                                    :data="uploadData">
                                <div style="padding: 20px 0">
                                    <Icon type="ios-cloud-upload" size="52" style="color: #3399ff"></Icon>
                                    <p><span style="color:#1890ff">点击上传</span>，或拖拽文件到这里上传。</p>
                                    <div style="color: #a0a3a7;font-size: 13px; align-content: flex-end;">仅支持Excel、Csv、Json格式的文件</div>
                                </div>
                            </Upload>
                        </form-item>
                        <div>
                            格式示例:
                            <Tabs size="small" style="width:300px">
                                <TabPane label="Excel">
                                    <img width="300" src="${base}/jmreport/desreport_/images/excel-ds-eg.png"/>
                                </TabPane>
                                <TabPane label="Csv">
                                    <img width="300" src="${base}/jmreport/desreport_/images/excel-ds-eg.png"/>
                                </TabPane>
                                <TabPane label="Json">
                                    <img width="300" src="${base}/jmreport/desreport_/images/json-ds-eg.png"/>
                                </TabPane>
                            </Tabs>
                        </div>
                    </i-col>
                </Row>
                <Row style="margin-top:10px;">
                    数据预览
                    <Tabs size="small" type="card">
                        <TabPane :label="table.name" v-for="table in tables">
                        </TabPane>
                    </Tabs>
                    <div>
                        <i-table ref="viewParamTable"  stripe :columns="tableData.columns" :data="tableData.datas" :loading="tableData.loading"></i-table>
                    </div>
                </Row>
            </i-form>
        </div>
    </Modal>
</div>
</script>

<script>
    Vue.component('j-files-ds-uploader', {
        template: '#files-ds-uploader',
        props: {
            settings: {
                type: Object,
                required: false,
                default: () => {
                }
            },
        },
        data(){
            return {
                visible: true,
                // 加载中标识
                loading: true,
                currentDataset:{
                    id: ""
                },
                currentReportId: "",
                formData: {
                    file: '',
                },
                formDataValidate:{
                    file:[
                        { required: true, message: '请上传数据文件', trigger: 'blur' }
                    ],
                },
                // 上传headers
                uploadHeaders:{},
                // 上传文件前缀
                uploadBaseUrl: baseFull,
                uploadedFields:[],
                // 上传文件接口data
                uploadData: {
                    reportId: "",
                    isSingle: true
                },
                tables: [],
                tableData: {
                    columns: [],
                    datas: [],
                    loading: false
                }
            }
        },
        created(){
            // 初始化数据
            this.init();
            // 展示弹窗
            this.visible = true;
        },
        methods: {
            /**
             * 初始化数据
             */
            init(){
                this.uploadHeaders={"X-Access-Token":this.getToken(),"token":this.getToken()}
                this.currentReportId = "";
                if (!this.izSharedSource) {
                    this.currentReportId = excel_config_id;
                }
                this.uploadData.reportId = this.currentReportId

                if (this.settings && this.settings.dbId) {
                    this.currentDataset = this.settings
                    $http.get({
                        url: api.getSingleFileDataset,
                        data: {
                            id: this.currentDataset.dbId
                        },
                        success: (result) => {
                            let fileData = result
                            if (result.dbUrl) {
                                this.tables = JSON.parse(fileData.dbUrl)
                                if (this.tables && this.tables.length > 0) {
                                    fileData["fileName"] = this.tables[0].fileName
                                    this.uploadedFields.push(fileData)
                                    this.previewTableData(this.tables[0].name)
                                }
                            }
                        }
                    });
                }
            },
            reset(){
                this.tables = []
                this.tableData = {
                    columns: [],
                    datas: [],
                    loading: false
                }
                this.uploadedFields = []
            },
            /**
             * 获取token
             * @returns {string}
             */
            getToken(){
                return window.localStorage.getItem('JmReport-Access-Token')
            },
            /**
             * 保存数据
             */
            ok(){
                this.$emit("ok", this.uploadedFields[0])
            },
            close(){
                // 删除 文件!
                if(!this.currentDataset.dbId){
                    this.doDeleteFile(this.uploadedFields[0])
                }
                this.$emit('close')
            },
            handleFileDsUploadSuccess(res){
                if (!res.success) {
                    this.$Message.warning(res.message);
                } else {
                    // 支持 Windows 和 Linux 的路径分隔符
                    const separators = ['\\', '/'];
                    // 找到最后一个分隔符的位置
                    const lastSeparatorIndex = Math.max(...separators.map(sep => res.message.lastIndexOf(sep)));
                    // 提取文件名（包含扩展名）
                    let fileName = res.message.substring(lastSeparatorIndex + 1);
                    this.uploadedFields = []
                    let fileData = res.result
                    if (fileData.dbUrl) {
                        this.tables = JSON.parse(fileData.dbUrl)
                        if (this.tables && this.tables.length > 0) {
                            fileData["fileName"] = this.tables[0].fileName
                            this.uploadedFields.push(fileData)
                            this.previewTableData(this.tables[0].name)
                        } else {
                            this.$Message.error("文件上传失败,请检查文件格式是否符合要求.")
                        }
                    } else {
                        this.$Message.error("文件上传失败,请检查文件格式是否符合要求.")
                    }
                }
            },
            //上传文件大小
            handleMaxSize (file,size) {
                console.log("file===>",file)
                console.log("size===>",size)
                this.$Notice.warning({
                    title: '超出文件大小限制',
                    desc: '文件  ' + file.name + ' 太大，请上传'+size+'M以内文件',
                    duration: 6
                });
            },
            deleteFileTable(uploadedFile){
                this.$Modal.confirm({
                    title: "确认删除",
                    content: "确定要删除表吗，删除之后无法恢复!",
                    closable: true,
                    onOk: (res) => {
                        this.doDeleteFile(uploadedFile)
                    },
                });
            },
            doDeleteFile(uploadedFile) {
                if (uploadedFile) {
                    $http.del({
                        url: api.delFilesDatasourceByFile,
                        data: {
                            reportId: this.currentReportId,
                            fileName: uploadedFile.fileName,
                            isSingle: true
                        },
                        success: (res) => {
                            this.reset();
                        }
                    })
                }
            },
            previewTableData(tableName) {
                this.tableData.loading = true;
                $http.get({
                    contentType: 'json',
                    url: api.previewFilesDatasource,
                    data: {
                        reportId: this.currentReportId,
                        tableName: tableName
                    },
                    success:(result)=>{
                        this.tableData.loading = false;
                        let columns = []
                        if(result && result.length > 0) {
                            this.tableData.datas = result
                            Object.keys(result[0]).forEach((key) => {
                                let temp = {title: key, key: key, tooltip: true, width: 150};
                                columns.push(temp)
                            });
                            this.tableData.columns = columns;
                        }
                    }
                })
            }
        }
    })
</script>

<style scoped>
    .jm-files-ds-uploader{
        .upload-content{
            display: flex;
            justify-content: space-between;
        }
        .uploaded-files{
            padding: 5px 10px;
            border: 1px dashed #d4d4c7;
            border-radius: 4px;
            .file-name{
                display: flex;
                justify-content: space-between;
            }
        }
    }
</style>