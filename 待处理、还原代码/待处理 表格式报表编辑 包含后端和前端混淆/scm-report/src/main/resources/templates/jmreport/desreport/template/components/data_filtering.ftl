<script type="text/x-template" id="data-filtering-template">
    <div class="title-setting-fontsize">
        <Submenu name="data-filtering" style="border-bottom: inset 1px;">
            <template slot="title" ><span class="rightFontSize">数据过滤</span></template>
            <div class="blockDiv">
                <Row class="ivurow">
                    <p>显示X轴前&nbsp;&nbsp;</p>
                    <InputNumber style="width: 10%" :min="0" size="small" style="margin-left: 4px;" v-model="dataFilter.filterCount" @on-blur="onDataFilterChange"/>
                    <p>项</p>
                </Row>
            </div>
        </Submenu>
    </div>
</script>
<script>
    Vue.component('j-data-filtering', {
        template: '#data-filtering-template',
        props: {
            settings: {
                type: Object,
                required: true,
                default: () => {
                    
                }
            }
        },
        data(){
            return {
                dataFilter:{
                    //过滤数量
                    filterCount: null 
                }
            }
        },
        watch: {
            settings: {
                deep: true,
                immediate: true,
                handler: function (){
                    this.initData()
                }
            }
        },
        methods: {
            initData: function (){
                if (this.settings){
                    this.dataFilter = Object.assign(this.dataFilter, this.settings)
                }
            },
            onDataFilterChange(){
                this.$emit('change', this.dataFilter)
            }
        }
    })
</script>