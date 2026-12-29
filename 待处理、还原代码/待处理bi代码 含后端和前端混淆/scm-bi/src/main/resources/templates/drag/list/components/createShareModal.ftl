<script type="text/x-template" id="shareUrlModal">
    <div>
        <Modal v-model="visible" title="创建分享链接" :footer-hide="true">
            <i-form ref="sharePageForm" label-position="left">
                <template v-if="shareObj.status=='1'">
                    <form-item label="过期时间" :model="shareObj">
                        <template #label>
                            <span>过期时间</span>
                            <Tooltip content="分享链接的有效期" placement="top">
                                <i class="ivu-icon ivu-icon-ios-help-circle-outline" style="font-size: 16px"></i>：
                            </Tooltip>
                        </template>
                        <RadioGroup v-model="shareObj.termOfValidity">
                            <Radio label="0">永久有效</Radio>
                            <Radio label="7">7天</Radio>
                            <Radio label="1">1天</Radio>
                        </RadioGroup>
                    </form-item>
                    <form-item label="开启密码">
                        <template #label>
                            <span>开启密码</span>
                            <Tooltip content="进入仪表盘时，校验分享设置的密码" placement="top">
                                <i class="ivu-icon ivu-icon-ios-help-circle-outline" style="font-size: 16px"></i>：
                            </Tooltip>
                        </template>
                        <RadioGroup v-model="shareObj.previewLockStatus">
                            <Radio label="0">否</Radio>
                            <Radio label="1">是</Radio>
                        </RadioGroup>
                    </form-item>
                    <form-item label="校验Token">
                        <template #label>
                            <span>开启校验</span>
                            <Tooltip content="开启后，分享链接的会校验临时TOKEN " placement="top">
                                <i class="ivu-icon ivu-icon-ios-help-circle-outline" style="font-size: 16px"></i>：
                            </Tooltip>
                        </template>
                        <i-switch v-model="shareObj.shareToken" true-value="1" false-value="0">
                            <template #open><span>是</span></template><template #close><span>否</span></template>
                        </i-switch>
                    </form-item>
                </template>
                <template v-if="shareObj.status=='0'">
                    <form-item label="预览链接:" style="display: flex">
                        <i-input v-model="shareObj.previewUrl" readonly style="min-width: 400px">
                            <template #append>
                                <Tooltip content="新窗口打开" placement="top-start" :transfer="true">
                                    <Button type="primary" @click="goShare"><i class="ivu-icon ivu-icon-md-log-in" style="font-size: 16px"></i></Button>
                                </Tooltip>
                                <Tooltip content="复制分享路径" placement="top-start" :transfer="true">
                                    <Button type="primary" @click="copyClick(shareObj.previewUrl)"><i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i></Button>
                                </Tooltip>
                            </template>
                        </i-input>
                    </form-item>
                    <form-item label="预览密码:" style="display: flex" v-if="shareObj.previewLockStatus == '1'">
                        <i-input v-model="shareObj.previewLock" readonly style="min-width: 100px">
                            <template #append>
                                <Button type="primary" @click="copyClick(shareObj.previewLock)"><i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i></Button>
                            </template>
                        </i-input>
                    </form-item>
                </template>
            </i-form>
            <div style="display: flex; justify-content: flex-end;">
                <template v-if="shareObj.status=='1'">
                    <i-button @click="handleCancel">取消</i-button>
                    <i-button type="primary" @click="handleCreate" style="margin-left: 10px">确定分享</i-button>
                </template>
                <template v-if="shareObj.status=='0'">
                    <i-button @click="handleNoShare" style="margin-left: 10px">取消分享</i-button>
                </template>
            </div>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-create-share-modal', {
        template: '#shareUrlModal',
        data() {
            return {
                visible: false,
                shareObj: {
                    id:"",
                    dragId:"",
                    termOfValidity:"0",
                    previewLockStatus:"0",
                    previewLock:"",
                    previewUrl:"",
                    status:'1',
                    shareToken:'1'
                }
            }
        },
        methods: {
            show(obj) {
                if(obj.id){
                   this.shareObj = {...obj};
                   this.shareObj.shareToken = obj.shareToken?'1':'0';
                }else{
                   this.shareObj = Object.assign(obj,{id:"",termOfValidity:"0", previewLockStatus:"0", previewLock:"", previewUrl:"", status:'1', shareToken:'1'})
                }
                this.visible = true;
            },
            //取消事件
            handleCancel(){
                this.visible = false
            },
            //创建分享
            handleCreate() {
                let that = this;
                let protocol = window.location.protocol;
                let host = window.location.host;
                that.shareObj.previewUrl = protocol+"//"+host+BASE_URL+"/jimubi/share/view/"+that.shareObj.dragId;
                let data = Object.assign({...that.shareObj},{status:"0"})
                $Http.post({
                    contentType: 'json',
                    url: that.shareObj.id ? api.shareEdit : api.shareAdd,
                    data: data,
                    success: (res) => {
                        if (res) {
                            that.shareObj = Object.assign({...that.shareObj},res);
                        }
                    },
                    error: () => {
                        that.$Message.warning("创建分享失败！")
                    }
                })
            },
            //取消分享
            handleNoShare(){
                this.shareObj.termOfValidity = "0";
                this.shareObj.previewLockStatus = "0";
                this.shareObj.status = "1";
                this.shareObj.previewUrl = "";
                this.shareObj.previewLock = "";
                $Http.post({
                    contentType: 'json',
                    url: api.shareEdit,
                    data: {...this.shareObj},
                    success: (res) => {
                        this.handleCancel()
                    }
                })
            },
            goShare(){
                window.open(this.shareObj.previewUrl,"_blank")
            },
            copyClick(text){
                let textarea = document.createElement('textarea');
                textarea.value =  text;
                document.body.appendChild(textarea);
                textarea.select(); // 选择对象;
                document.execCommand("Copy"); // 执行浏览器复制命令
                document.body.removeChild(textarea)
                this.$Message.success('复制成功');
            }
        }
    })
</script>
<style scoped>
    /*.ivu-tooltip-rel{*/
    /*    cursor: pointer;*/
    /*    z-index:999 !important;*/
    /*}*/
</style>
