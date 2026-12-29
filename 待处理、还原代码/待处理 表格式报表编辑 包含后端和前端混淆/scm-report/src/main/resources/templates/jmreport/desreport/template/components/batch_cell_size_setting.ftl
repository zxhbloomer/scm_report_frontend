<script type="text/x-template" id="batch-size-setting-template">
    <div>
        <Modal :loading="true" v-model="show" :width="200" @on-ok="onSave" @on-cancel="onCancel" class="batch-size-setting expression">
            <p slot="header">
            <span>单元格宽高设置</span>
            </p>
            <i-form label-colon :label-width="90">
                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>列宽：</span>
                    </i-col>
                    <i-col span="18">
                        <InputNumber v-model="width" :min="0" :max="1000" controls-outside style="width: 80%" ></InputNumber>
                    </i-col>
                </Row>
                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>行高：</span>
                    </i-col>
                    <i-col span="18">
                        <InputNumber v-model="height" min="0" :max="1000" controls-outside style="width: 80%" ></InputNumber>
                    </i-col>
                </Row>
            </i-form>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-batch-size-setting', {
        template: '#batch-size-setting-template',
        props: {
            show:{
                type: Boolean,
                required: false,
                default: false
            },
        },
        data(){
            return {
                //update-begin---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
                // 列宽
                width: '',
                // 行高
                height: ''
                //update-end---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
            }
        },
        created(){
        },
        mounted(){
            //update-begin---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
            this.width = '';
            this.height = '';
            //update-end---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
        },
        methods:{
            onSave(){
                this.$emit('change', this.getEmitParam())
                //update-begin---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
                this.width = '';
                this.height = '';
                //update-end---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
            },
            onCancel(){
                this.$emit('cancel', false)
                //update-begin---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
                this.width = '';
                this.height = '';
                //update-end---author:chenrui ---date:20240315  for：[QQYUN-8513]批量设置单元格，设置后，再次打开，数据还是原来数值------------
            },
            // 获取回传的参数
            getEmitParam(){
              return {
                  width: this.width,
                  height: this.height
              }
            },
        }
    })
</script>
<style>
    .batch-size-setting .ivu-col-span-6>span{
        display: inline-block;
        height: 32px;
        line-height: 32px;
    }
</style>