<#include "tree_select_radio.ftl">
<script type="text/x-template" id="dragModal">
    <div>
        <Modal v-model="visible" width="600" draggable :title="modalTitle" ok-text="确认">
            <i-form ref="dragPageForm" :model="dragModal" label-position="right" :label-width="100" :rules="rules">
                <form-item label="名称:" prop="name" >
                    <i-input v-model="dragModal.name" style="width: 70%"/>
                </form-item>
                <form-item label="文件夹:" prop="type">
                    <j-tree-select-radio ref="selectRadioRef" defaultWidth="70%" v-model="dragModal.type" :initValue="dragModal.type" @on-change="handleOnChange" />
                </form-item>
                <form-item label="封面图:">
                    <template v-if="dragModal.coverUrl">
                        <div class="demo-upload-list">
                            <img :src="getImgUrl" fit="cover" width="100%" height="100%" />
                            <div class="demo-upload-list-cover">
                                <Icon type="ios-trash-outline" @click="dragModal.coverUrl = ''"></Icon>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <Upload
                                style="display: inline-block;width:68px;"
                                :headers="uploadHeader"
                                :before-upload="handleUpload"
                                :action="actionUrl"
                                :format="['jpg','jpeg','png']"
                                :on-format-error="handleFormatError"
                                :on-exceeded-size="handleMaxSize"
                                :on-success="handleSuccess">
                            <div class="upload-div">
                                <i class="ivu-icon ivu-icon-md-add" style="font-size: 24px"></i>
                            </div>
                        </Upload>
                    </template>
                </form-item>
                <form-item label="保护码:" prop="protectionCode" >
                    <i-input type="password" password  v-model="dragModal.protectionCode" style="width: 50%" placeholder="请输入保护码"></i-input>
                </form-item>
            </i-form>
            <div slot="footer">
                <i-button type="primary" :loading="loading" @click="handleOk('1')">保存</i-button>
                <i-button type="primary" :loading="loading" @click="handleOk('2')">保存并设计</i-button>
            </div>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-drag-modal', {
        template: '#dragModal',
        data() {
            return {
                id: "",
                modalTitle: "新增",
                visible: false,
                dragModal: {
                    id: "",
                    name: "",
                    coverUrl: "",
                    type: "",
                    protectionCode: "",
                    theme: 'default',
                    style: 'default',
                    backgroundImage:""
                },
                uploadHeader: {},
                actionUrl: "",
                loading:false,
                rules:{
                    name: [
                        { required: true, message: '请填写仪表盘名称', trigger: 'change' }
                    ],
                    type: [
                        { required: true, message: '请选择所属文件夹', trigger: 'change' }
                    ]
                }
            }
        },
        mounted() {
            this.uploadHeader = {"X-Access-Token": window.localStorage.getItem('JmReport-Access-Token')};
            this.actionUrl = BASE_URL + "/jmreport/upload";
        },
        computed: {
            getImgUrl(){
               return this.dragModal.coverUrl.startsWith("http")?this.dragModal.coverUrl:BASE_URL + '/jmreport/img/'+this.dragModal.coverUrl;
            }
        },
        methods: {
            show(data,sourceType) {
                this.initTree(sourceType)
                this.handleReset();
                if (data) {
                    let type = sourceType=='screen'?'数据大屏':'仪表盘';
                    this.modalTitle = (data.id?`编辑` : `新建`)+type;
                    this.initData(data);
                }
                this.visible = true;
            },
            initTree(sourceType){
                this.$refs.selectRadioRef.sourceType = sourceType;
                this.$refs.selectRadioRef.loadTreeRoot();
            },
            initData(data){
                this.dragModal.id = data.id;
                this.dragModal.name = data.name;
                this.dragModal.coverUrl = data.coverUrl;
                this.dragModal.type = data.type || '0';
                this.dragModal.theme = data.theme;
                this.dragModal.style = data.style;
                if(data.backgroundImage) {
                    this.dragModal.backgroundImage = data.backgroundImage;
                }
                if(data.protectionCode){
                    this.dragModal.protectionCode =  atob(data.protectionCode);
                }
            },
            /**
             * 树值改变事件
             */
            handleOnChange(value) {
                this.dragModal.type = value;
                this.$refs['dragPageForm'].validateField('type');
            },
            handleReset(){
                this.$refs['dragPageForm'].resetFields()
                this.close();
            },
            //关闭事件
            handleCancel() {
                this.visible = false
                this.close();
            },
            close() {
                this.dragModal.id = "";
                this.dragModal.name = "";
                this.dragModal.coverUrl = "";
                this.dragModal.type = "";
                this.dragModal.theme = "";
                this.dragModal.style = "";
                this.dragModal.backgroundImage = "";
            },
            //确定事件
            handleOk(type) {
                let that = this;
                that.$refs['dragPageForm'].validate((valid) => {
                    console.log(valid)
                    if (valid) {
                        let data = {...that.dragModal}
                        if(data.protectionCode){
                            data.protectionCode = btoa(data.protectionCode)
                        }
                        that.loading = true;
                        $Http.post({
                            contentType: 'json',
                            url: that.dragModal.id ? api.edit : api.add,
                            data: data,
                            success: (res) => {
                                that.loading = false;
                                if (res) {
                                    that.handleCancel()
                                    that.$emit('ok',{type,id:res.id,style:res.style})
                                }
                            },
                            error: (e) => {
                                that.loading = false;
                                that.$Message.warning(e.message || "创建仪表盘失败！")
                            }
                        })
                    }
                })
            },
            handleUpload(file) {
                this.file = file;
                return true;
            },
            handleFormatError(file) {
                this.$Notice.warning({
                    title: '文件格式不正确',
                    desc: '文件 ' + file.name + ' 格式不正确，请上传 jpg 或 png 格式的图片。'
                });
            },
            handleMaxSize(file) {
                this.$Notice.warning({
                    title: '超出文件大小限制',
                    desc: '文件 ' + file.name + ' 太大，不能超过 2M。'
                });
            },
            handleSuccess(res) {
                if (res != null && res.message) {
                    let that = this
                    this.$nextTick(()=>{
                        that.dragModal.coverUrl = res.message;
                    })
                }
            },
        }
    })
</script>
<style>
    .demo-upload-list {
        display: inline-block;
        width: 68px;
        height: 68px;
        text-align: center;
        line-height: 68px;
        border: 1px solid transparent;
        border-radius: 4px;
        overflow: hidden;
        background: #fff;
        position: relative;
        box-shadow: 0 1px 1px rgba(0, 0, 0, .2);
        margin-right: 4px;
    }

    .demo-upload-list img {
        width: 100%;
        height: 100%;
    }

    .demo-upload-list-cover {
        display: none;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgba(0, 0, 0, .6);
    }

    .demo-upload-list:hover .demo-upload-list-cover {
        display: block;
    }

    .demo-upload-list-cover i {
        color: #fff;
        font-size: 20px;
        cursor: pointer;
        margin: 0;
    }

    .upload-div {
        width: 68px;
        height: 68px;
        line-height: 68px;
        border: 1px solid #dcdee2;
        display: flex;
        justify-content: center;
        align-items: center;
    }
</style>