<script type="text/x-template" id="print-setting-template">
    <div>
        <Modal :loading="true" v-model="show" :width="500" @on-ok="onPrintSettingSave" @on-cancel="onPrintSettingCancel" class="print-setting expression">
            <p slot="header">
            <span>打印设置
<#--               <Tooltip :transfer="true" content="打印文档" placement="top">-->
<#--                  <a class="jimu-table-tip help-color" href="https://help.jeecg.com/jimureport/print.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>-->
<#--               </Tooltip>-->
            </span>
            </p>
            <i-form label-colon :label-width="90">
                <Row>
                    <i-col span="6">
                        <span>打印纸张：</span>
                    </i-col>
                    <i-col span="18">
                        <i-select v-model="paper" @on-change="onPaperChange">
                            <i-option v-for="(item, index) in paperList" :index="index" :value="item.paper">
                                {{ getPaperText(item) }}
                            </i-option>
                        </i-select>
                    </i-col>
                    <span style="color: #ed4014;font-size: 13px;margin-top: 2px;position: relative;left: 118px" v-if="showPageError" type="warning">修改打印纸张不会影响打印时选择的纸张尺寸</span>
                </Row>

                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>打印布局：</span>
                    </i-col>
                    <i-col span="18">
                        <RadioGroup v-model="layout" @on-change="onLayoutChange">
                            <Radio label="portrait" border>
                                <span>纵向</span>
                            </Radio>
                            <Radio label="landscape" border>
                                <span>横向</span>
                            </Radio>
                        </RadioGroup>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>打印边距(mm)：</span>
                    </i-col>
                    <i-col span="18">
                        <i-input type="number" v-model="marginX" style="width: 40%" @on-change="onPaperMarginXChange"></i-input>
                        -
                        <i-input type="number" v-model="marginY" style="width: 40%" @on-change="onPaperMarginYChange"></i-input>
                    </i-col>
                </Row>


                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>像素宽高(px)：</span>
                    </i-col>
                    <i-col span="18">
                        <i-input v-model="pxWidth" readonly style="width: 40%"></i-input>
                        -
                        <i-input v-model="pxHeight" readonly style="width: 40%"></i-input>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>打印清晰度：</span>
                    </i-col>
                    <i-col span="18">
                        <slider :min="1" :max="10" v-model="definition"></slider>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>回调接口：</span>
                    </i-col>
                    <i-col span="18">
                        <i-input v-model="printCallBackUrl" style="width: 100%"></i-input>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>显示页码：</span>
                    </i-col>
                    <i-col span="18">
                        <i-switch :before-change="()=>{return new Promise((resolve) =>{this.$Message.warning(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'))})}"></i-switch>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px" v-if="paginationShow">
                    <i-col span="6">
                        <span>页码位置：</span>
                    </i-col>
                    <i-col span="18">
                        <RadioGroup v-model="paginationLocation">
                            <Radio label="left" border>
                                <span>左</span>
                            </Radio>
                            <Radio label="middle" border>
                                <span>中</span>
                            </Radio>
                            <Radio label="right" border>
                                <span>右</span>
                            </Radio>
                        </RadioGroup>
                    </i-col>
                </Row>
                <#-- update-begin---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>页眉页脚：</span>
                        <Tooltip :transfer="true" content="仅支持默认打印" placement="top">
                            <Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/>
                        </Tooltip>
                    </i-col>
                    <i-col span="3">
                        <i-switch :before-change="()=>{return new Promise((resolve) =>{this.$Message.warning(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'))})}"></i-switch>
                    </i-col>
                    <i-col span="15">
                        <Alert v-if="showHeaderFooterWarn" type="warning">上下边距小于10mm页眉页脚可能显示不全</Alert>
                    </i-col>
                </Row>

                <Row style="margin-top: 8px" v-if="headerFooterShow">
                    <i-col span="6">
                        <span>页眉：</span>
                    </i-col>
                    <i-col span="3">
                        <i-select v-model="headerLocation" style="width:50px">
                            <i-option value="left" key="left">左</i-option>
                            <i-option value="middle" key="left">中</i-option>
                            <i-option value="right" key="left">右</i-option>
                        </i-select>
                    </i-col>
                    <i-col span="15">
                        <i-input v-model="headerText" placeholder="请输入页眉文本" maxlength="30" clearable />
                    </i-col>
                </Row>

                <Row style="margin-top: 8px" v-if="headerFooterShow">
                    <i-col span="6">
                        <span>页脚：</span>
                    </i-col>
                    <i-col span="3">
                        <i-select v-model="footerLocation" style="width:50px">
                            <i-option value="left" key="left">左</i-option>
                            <i-option value="middle" key="left">中</i-option>
                            <i-option value="right" key="left">右</i-option>
                        </i-select>
                    </i-col>
                    <i-col span="15">
                        <i-input v-model="footerText" placeholder="请输入页脚文本" maxlength="30" clearable />
                    </i-col>
                </Row>
                <#-- update-end---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                <Row style="margin-top: 8px">
                    <i-col span="6">
                        <span>显示水印：</span>
                        <Tooltip :transfer="true" content="仅支持导出pdf和导出excel" placement="top">
                            <Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/>
                        </Tooltip>
                    </i-col>
                    <i-col span="18" style="margin-top: 4px">
                        <i-switch :before-change="()=>{return new Promise((resolve) =>{this.$Message.warning(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'))})}"></i-switch>
                    </i-col>
                </Row>
                <Row style="margin-top: 8px" v-if="watermarkShow">
                    <i-col span="6">
                        <span>文本：</span>
                    </i-col>
                    <i-col span="18">
                        <i-input v-model="watermarkText"></i-input>
                    </i-col>
                </Row>
                <Row style="margin-top: 8px" v-if="watermarkShow">
                    <i-col span="6">
                        <span>字号：</span>
                    </i-col>
                    <i-col span="18">
                        <i-select :transfer="true" v-model="fontsize">
                            <i-option class="rightFontSize" v-for="item in watermarkSizeOptions" :value="item.value">{{ item.label }}</i-option>
                        </i-select>
                    </i-col>
                </Row>
                <Row style="margin-top: 8px;z-index: 1" v-if="watermarkShow">
                    <i-col span="6">
                        <span>颜色：</span>
                    </i-col>
                    <i-col span="18">
                        <i-input v-model="watermarkColor">
                          <span slot="append">
                              <color-picker v-model="watermarkColor" :editable="false"  :transfer="true"/>
                          </span>
                        </i-input>
                    </i-col>
                </Row>
                <Row style="margin-top: 8px;z-index: 1" v-if="watermarkShow">
                    <i-col span="6">
                        <span>旋转角度：</span>
                    </i-col>
                    <i-col span="18">
                        <slider class="print-rotation-angle" :tip-format="getFormatter" v-model="rotationAngle" :min="-180" :max="180"></slider>
                    </i-col>
                </Row>
            </i-form>
        </Modal>
    </div>
</script>
<script>
    const papers = [
        {paper: 'A4', width: 210, height: 297},
        {paper: 'A3', width: 297, height: 420},
        {paper: 'Letter', width: 216, height: 279},
        {paper: 'Legal', width: 216, height: 355},
        {paper: 'Executive', width: 184, height: 266}
    ]
    Vue.component('j-print-setting', {
        template: '#print-setting-template',
        props: {
            show:{
                type: Boolean,
                required: false,
                default: false
            },
            config: {
                type: String,
                required: false,
                default:()=>{}
            },
            settings: {
                type: Object,
                required: true,
                default:()=>{}
            }
        },
        data(){
            return {
                paperList: [],
                //纸张标识
                paper: '',
                // 纸张宽高
                width: '',
                height: '',
                //清晰度 e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg==
                definition: '',
                //是否套打
                isBackend: '',
                dpi:'',
                pxWidth: '',
                pxHeight: '',
                marginX: 10,
                marginY: 10,
                layout: 'portrait',
                paginationShow: true,
                paginationLocation: 'middle',
                <#-- update-begin---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                // 是否显示页眉页脚
                headerFooterShow: false,
                // 页眉位置
                headerLocation: 'left',
                // 页眉内容
                headerText: '',
                // 页脚位置
                footerLocation: 'left',
                // 页脚文本
                footerText: '',
                // 套打时是否允许设置检查
                enableWhenBackend: ()=> {
                    return new Promise((resolve) => {
                        if (this.isBackend) {
                            this.$Message.warning('套打时不可以设置该选项')
                        } else {
                            resolve();
                        }
                    });
                },
                <#-- update-end---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                <#-- update-begin---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
                //是否显示水印
                watermarkShow: false,
                //水印文本
                watermarkText: '积木报表',
                //颜色
                watermarkColor:'#d5d5d5',
                //旋转角度
                rotationAngle: -45,
                //字体大小
                fontsize: 28,
                watermarkSizeOptions:[
                  { label:10, value: 10 },
                  { label:12, value: 12 },
                  { label:14, value: 14 },
                  { label:16, value: 16 },
                  { label:18, value: 18 },
                  { label:20, value: 20 },
                  { label:22, value: 22 },
                  { label:24, value: 24 },
                  { label:26, value: 26 },
                  { label:28, value: 28 },
                  { label:36, value: 36 },
                  { label:48, value: 48 },
                  { label:72, value: 72 },
              ],
              <#-- update-end---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
              showPageError: false
            }
        },
        created(){
            this.initPaperList()
            this.getWindowDpi()
        },
        watch:{
            config:{
                immediate: true,
                handler: function(){
                    this.initPaperList()
                }
            },
            settings:{
                deep: true,
                immediate: true,
                handler: function(){
                    this.resetForm(this.settings)
                }
            }
        },
        computed:{
            <#-- update-begin---author:chenrui ---date:20240726  for：[TV360X-1922]【积木】上下边距小于10mm页眉页脚可能显示不全。给个警告---------- -->
            showHeaderFooterWarn(){
                if(this.headerFooterShow && this.marginY < 10 ){
                    return true;
                }else{
                    return false;
                }
            }
            <#-- update-end---author:chenrui ---date:20240726  for：[TV360X-1922]【积木】上下边距小于10mm页眉页脚可能显示不全。给个警告---------- -->
        },
        methods:{
            onPrintSettingSave(){
               // console.log('this.getEmitParam()', this.getEmitParam())
                this.$emit('change', this.getEmitParam())
            },
            onPrintSettingCancel(){
                this.$emit('change', false)
            },
            // 获取回传的参数
            getEmitParam(){
              return {
                  paper: this.paper,
                  width: this.width,
                  height: this.height,
                  definition: this.definition,
                  isBackend: this.isBackend,
                  marginX: this.marginX || 0,
                  marginY: this.marginY || 0,
                  layout: this.layout,
                  printCallBackUrl: this.printCallBackUrl,
                  paginationShow: this.paginationShow,
                  paginationLocation: this.paginationLocation,
                  <#-- update-begin---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                  headerFooterShow: this.headerFooterShow,
                  headerLocation: this.headerLocation,
                  headerText: this.headerText,
                  footerLocation: this.footerLocation,
                  footerText: this.footerText,
                  <#-- update-end---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                  <#-- update-begin---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
                  fontsize: this.fontsize,
                  rotationAngle: this.rotationAngle,
                  watermarkColor: this.watermarkColor,
                  watermarkText: this.watermarkText,
                  watermarkShow: this.watermarkShow,
                  <#-- update-end---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
              }
            },
            // 纸张大小改变事件
            onPaperChange(value){
                this.showPageError = value !== 'A4';
                let arr = this.paperList.filter(item=>{
                    return item.paper === value
                })
                this.resetForm(arr[0])
            },
            onPaperMarginYChange(event){
                let temp = parseInt(event.target.value || 0)
                if(temp<0){
                    temp = 0
                }
                this.marginY = temp
                if(this.layout == 'portrait'){
                    this.pxHeight = this.getPxHeight(this.height)+'px'
                }else{
                    this.pxWidth = this.getPxHeight(this.height)+'px'
                }
            },
            onPaperMarginXChange(event){
                let temp = parseInt(event.target.value || 0)
                if(temp<0){
                    temp = 0
                }
                this.marginX = temp
                if(this.layout == 'portrait'){
                    this.pxWidth = this.getPxWidth(this.width)+'px'
                }else{
                    this.pxHeight = this.getPxWidth(this.width)+'px'
                }
            },
            getPaperText(item){
              return item.paper+'：'+item.width+'mm x '+item.height+'mm'
            },
            initPaperList(){
                let printPaper = []
                if(this.config){
                    let config2 = JSON.parse(this.config)
                    if(config2 && config2['printPaper']){
                        printPaper = config2['printPaper']
                    }
                }
                let arr = []
                for(let item of papers){
                    arr.push(item)
                }
                for(let item of printPaper){
                    arr.push({
                        paper: item.title, width: item['size'][0], height: item['size'][1]
                    })
                }
                this.paperList = [...arr]
            },
            resetForm: function (param) {
                if(param){
                    this.paper = param.paper
                    this.showPageError = this.paper !== 'A4';
                    this.width = param.width
                    this.height = param.height
                    if(param.marginX || param.marginX==0){
                        this.marginX = param.marginX
                    }
                    if(param.marginY || param.marginY==0){
                        this.marginY = param.marginY
                    }
                    if(param.layout){
                        this.layout = param.layout
                    }
                    this.resetPrintPx();
                    if(param.definition){
                        this.definition = param.definition
                    }
                    if(param.isBackend===true || param.isBackend===false){
                        this.isBackend = param.isBackend
                    }
                    this.printCallBackUrl = param.printCallBackUrl || ''
                    this.paginationShow = param.paginationShow || false
                    if(param.paginationLocation){
                        this.paginationLocation = param.paginationLocation
                    }
                    <#-- update-begin---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                    this.headerFooterShow = param.headerFooterShow || false
                    if(param.headerLocation){
                        this.headerLocation = param.headerLocation
                    }
                    if(param.headerText){
                        this.headerText = param.headerText
                    }
                    if(param.footerLocation){
                        this.footerLocation = param.footerLocation
                    }
                    if(param.footerText){
                        this.footerText = param.footerText
                    }
                    <#-- update-end---author:chenrui ---date:20240723  for：[TV360X-1902]打印设置弹窗增加页眉页脚配置---------- -->
                    this.setWatermark(param);
                }
            },
            // 重置宽高px的值
            resetPrintPx(){
                let pxWidth = this.getPxWidth(this.width)+'px'
                let pxHeight = this.getPxHeight(this.height)+'px'
                if(this.layout == 'portrait'){
                    this.pxWidth = pxWidth
                    this.pxHeight = pxHeight
                }else{
                    this.pxWidth = pxHeight
                    this.pxHeight = pxWidth
                }
            },
            //获取窗口dpi
            getWindowDpi(){
                //25.41 1英寸=25.41mm 96是window默认dpi,mac:72
                let arrDPI = new Array();
                if ( window.screen.deviceXDPI != undefined ) {
                    arrDPI[0] = window.screen.deviceXDPI;
                    arrDPI[1] = window.screen.deviceYDPI;
                }
                else {
                    let tmpNode = document.createElement( "DIV" );
                    tmpNode.style.cssText = "width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden";
                    document.body.appendChild( tmpNode );
                    arrDPI[0] = parseInt( tmpNode.offsetWidth );
                    arrDPI[1] = parseInt( tmpNode.offsetHeight );
                    tmpNode.parentNode.removeChild( tmpNode );
                }
                this.dpi = [...arrDPI]
            },
            //获取像素宽
            getPxWidth(width){
                let margin = this.marginX
                if(this.isBackend==true){
                    margin = 0
                }
                return Math.ceil((width - margin*2)/25.41 * this.dpi[0]);
            },
            //获取像素高
            getPxHeight(height){
                let margin = this.marginY
                if(this.isBackend==true){
                    margin = 0
                }
                return Math.ceil((height-margin*2)/25.41 * this.dpi[1]);
            },
            // 布局改变
            onLayoutChange(value){
                this.layout = value
                this.resetPrintPx();
            },
            <#-- update-begin---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
            /**
             * 设置水印
             * @param param
             */
            setWatermark(param){
                if(param.watermarkShow){
                    this.watermarkShow = param.watermarkShow ? param.watermarkShow : false;
                }
                if(param.watermarkText){
                    this.watermarkText = param.watermarkText;
                }
                if(param.watermarkColor){
                    this.watermarkColor = param.watermarkColor;
                }
                if(param.rotationAngle){
                    this.rotationAngle = param.rotationAngle;
                }
                if(param.fontSize){
                    this.rotationAngle = param.fontSize;
                }
            },
            /**
             * 旋转角度格式化
             * @param value
             * @returns {string}
             */
            getFormatter(value){
                return value + '°';
            },
            /**
             * 旋转角度保存时替换
             * @param value
             * @returns {*}
             */
            getParser(value){
                return value.replace('°', '');
            },
            <#-- update-end---author:wangshuai ---date:20240731  for：【issues/2610、issues/803】积木报表如何加水印---------- -->
        }
    })
</script>
<style>
    .print-setting .ivu-col-span-6>span,.ivu-col-span-3{
        display: inline-block;
        height: 32px;
        line-height: 32px;
    }
    .print-setting .ivu-alert{
        margin-bottom: 0px;
        padding: 8px 16px 8px 16px;
        border-radius: 4px;
        color: #ed4014;
        font-size: 13px;
    }
    .print-setting .ivu-input-group-append{
        padding: 0;
        border: 0;
    }
    .print-setting .ivu-input-number{
        width: 100%;
    }
</style>