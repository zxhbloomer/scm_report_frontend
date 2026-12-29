<script type="text/x-template" id="find-replace-template">
    <div>
        <Modal draggable :loading="true" title="查找" v-model="show" :width="400" @on-cancel="onReplaceCancel" class="jm-find-replace">
            <i-form label-colon :label-width="75" @submit.native.prevent="handlerClickAction('find')">
                <form-item prop="findContent" label="查找内容">
                    <i-input v-model="findContent"  >
                        <template #append>
                            <div class="ivu-page-simple jmreport-find-count" modelvalue="2" v-if="showCount">
                                    <#-- 向前查询/向后查询先不展示 -->
<#--                                <div class="jmreport-find-prev jmreport-find-disabled">-->
<#--                                    <a><i class="ivu-icon ivu-icon-ios-arrow-back"></i></a>-->
<#--                                </div>-->
                                <div class="jmreport-find-content">
                                    {{currentIx}}/{{matchTotal}}
                                </div>
<#--                                <div class="jmreport-find-next">-->
<#--                                    <a><i class="ivu-icon ivu-icon-ios-arrow-forward"></i></a>-->
<#--                                </div>-->
                            </div>
                        </template>
                    </i-input>
                </form-item>
                <form-item v-if="mode!=='find'" prop="replaceTo" label="替换为">
                    <i-input v-model="replaceTo"  />
                </form-item>
                <Row v-if="mode!=='find'" justify="center" style="margin-top: 10px">
                    <i-col span="9" offset="5">
                        <Checkbox v-model="isMatchCase">区分大小写</Checkbox>
                    </i-col>
                    <i-col span="8" >
                        <Checkbox v-model="isExactMatch">单元格匹配</Checkbox>
                    </i-col>
                </Row>
                <Row justify="center" style="margin-top: 10px">
                    <div class="super-find">
                        <a @click="changeMode">
                            {{mode==='find'?'替换/高级查找':'快速查找'}}
                            <Icon :type="mode==='find'?'ios-arrow-down':'ios-arrow-up'" v-if="" />
                        </a>
                    </div>
                </Row>
            </i-form>
            <template #footer >
                <div class="jmreport-find-footer" :style="{justifyContent: mode==='find' ? 'flex-end' : 'space-between'}">
                    <div v-show="mode!=='find'">
                        <Button @click="handlerClickAction('replaceAll')">全部替换</Button>
                        <Button @click="handlerClickAction('replace')">替换</Button>
                    </div>
                    <Button type="primary" @click="handlerClickAction('find')">查找</Button>
                </div>
            </template>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-find-replace', {
        template: '#find-replace-template',
        props: {
            show:{
                type: Boolean,
                required: false,
                default: false
            },
            settings: {
                type: Object,
                required: true,
                default:()=>{}
            }
        },
        data(){
            return {
                // 模式
                mode: "find",
                // 查找内容
                findContent: "",
                // 替换为
                replaceTo: "",
                // 是否大小写匹配
                isMatchCase: false,
                // 是否完全匹配
                isExactMatch: false,
                // 是否显示查询数量
                showCount: false,
                // 当前选中
                currentIx: 1,
                // 查询到的全部数量
                matchTotal: 20
            }
        },
        watch:{
            show:{
                immediate: true,
                handler: function () {
                    // show的时候初始化属性
                    if(this.show){
                        this.findContent = '';
                        this.replaceTo = '';
                        this.isMatchCase = false;
                        this.isExactMatch = false;
                        this.showCount = false
                    }
                }
            },
            settings:{
                deep: true,
                immediate: true,
                handler: function () {
                    // 查找时展示或隐藏匹配数
                    if(this.settings) {
                        this.currentIx = this.settings.currentIx;
                        this.matchTotal = this.settings.matchTotal;
                        if (this.matchTotal && this.matchTotal > 0) {
                            this.showCount = true
                        } else if (this.matchTotal === 0) {
                            this.currentIx = 0
                            this.showCount = true
                        } else {
                            this.showCount = false
                        }
                    }
                }
            }
        },
        methods:{
            /**
             * 关闭弹窗事件
             */
            onReplaceCancel(){
                this.$emit('close', false)
            },
            /**
             * 统一的事件入口
             * @param action
             */
            handlerClickAction(action){
                this.$emit('change', this.buildEventParams(action))
            },
            /**
             * 根据不同事件action,返回不同的参数
             * @param action
             * @returns {{isExactMatch: *, replaceTo: *, isMatchCase: *, findContent: *, type: number}}
             */
            buildEventParams(action) {
                let actionType = 0;
                let replaceTo = this.replaceTo;
                if (action === 'find') {
                    actionType = 0;
                    replaceTo = '';
                } else if (action === 'replace') {
                    actionType = 0;
                } else if (action === 'replaceAll') {
                    actionType = 1;
                } else {
                    return;
                }
                return {
                    type: actionType,
                    findContent: this.findContent,
                    replaceTo: replaceTo,
                    isMatchCase: this.isMatchCase,
                    isExactMatch: this.isExactMatch,
                }
            },
            /**
             * 更换模式
             */
            changeMode(){
                if(this.mode === 'find'){
                    this.mode = 'replace';
                }else{
                    this.mode = 'find';
                    this.isMatchCase = false;
                    this.isExactMatch = false;
                }
            }
        }
    })
</script>
<style>
    .jmreport-find-count {
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
        -webkit-tap-highlight-color: transparent;
    }
    .jmreport-find-count .jmreport-find-next, .jmreport-find-count .jmreport-find-prev {
        margin: 0;
        border: 0;
        height: 22px;
        line-height: normal;
        font-size: 18px;
        display: inline-block;
        min-width: 22px;
        vertical-align: middle;
    }
    .jmreport-find-count .jmreport-find-content {
        display: inline-block;
        vertical-align: middle;
    }
    .jmreport-find-disabled {
        cursor: not-allowed;
    }
    .jmreport-find-disabled:hover {
        border-color: #dcdee2;
    }
    .jmreport-find-footer{
        display: flex;
    }
    .jm-find-replace .super-find {
        display: flex;
        justify-content: space-evenly;
        a {
            font-size: 13px;
            color: rgb(0 0 0 / 64%)
        }
        a:hover {
            color: rgb(0 0 0 / 84%)
        }
    }
</style>