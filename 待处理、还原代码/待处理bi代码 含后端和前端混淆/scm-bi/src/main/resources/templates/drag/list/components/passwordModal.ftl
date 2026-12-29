<script type="text/x-template" id="passwordModal">
    <div>
        <Modal v-model="visible" title="保护码校验" :footer-hide="true">
            <i-form ref="passwordPageForm" label-position="left" :model="passModal" :label-width="80" :rules="rules" @submit.native.prevent="handleOk" >
                <form-item label="保护码:" prop="password">
                    <i-input type="password" password  v-model="passModal.password" style="width: 50%" placeholder="请输入保护码"></i-input>
                </form-item>
                <div style="display: flex; justify-content: flex-end;">
                    <i-button @click="handleOk">确认</i-button>
                </div>
            </i-form>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-password-modal', {
        template: '#passwordModal',
        data() {
            return {
                id: "",
                visible: false,
                operateType: '',
                passModal:{
                    password: ""
                },
                dragObj: {},
                rules:{
                    password: [
                        { required: true, message: '请填写保护码', trigger: 'change' }
                    ],
                }
            }
        },
        methods: {
            show(obj,type) {
                this.passModal.password = '';
                this.operateType = type;
                this.dragObj = {...obj};
                this.visible = true;
            },
            //确定事件
            handleOk() {
                const that = this;
                that.$refs['passwordPageForm'].validate((valid) => {
                    if (valid) {
                        if(btoa(that.passModal.password) == that.dragObj.protectionCode){
                            that.$emit('ok',{...that.dragObj},that.operateType);
                            that.visible = false;
                        }else{
                            that.$Message.warning('保护码输入错误!')
                        }
                    }
                })
            }
        }
    })
</script>
