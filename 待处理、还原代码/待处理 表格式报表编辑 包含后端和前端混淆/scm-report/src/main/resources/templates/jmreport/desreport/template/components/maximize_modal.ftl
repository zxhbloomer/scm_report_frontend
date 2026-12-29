<script type="text/x-template" id="maximize_modal">
    <Modal :title="title" :fullscreen="functionScreen" v-model="maximizeModalShow" @on-ok="maximizeOk"
           @on-cancel="maximizeCancel">
        <i-input :disabled="disabled" class="area-height" type="textarea" v-model="textAreaValue" :placeholder="'请输入'+title" />
    </Modal>     
</script>
<script>
    Vue.component('j-maximize-modal', {
        template: '#maximize_modal',
        props:{
            disabled:{
                type: Boolean,
                default: false
            }
        },
        data(){
            return {
                textAreaValue:'',
                maximizeModalShow: false,
                functionScreen: true,
                title:''
            }
        },
        methods: {
            loadValue(value){
               this.maximizeModalShow = true;
               this.textAreaValue = value; 
            },
            maximizeCancel(){
                this.maximizeModalShow = false;
            },
            maximizeOk(){
                this.$emit("ok",this.textAreaValue);
                this.maximizeModalShow = false;
            }
        }
    })
</script>
<style scoped>
    .area-height .ivu-input {
        resize: both;
        width: 100%;
        height: 84vh;
    }
</style>