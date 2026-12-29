<script type="text/x-template" id="empty-template">
    <div id="layout-content" class="layout-base">
        <Layout>
            <Content id="container">
                <img src="${base}${customPrePath}/drag/list/core/img/nodata.png" style="width: 400px;">
<#--                <svg id="drag-svg" t="1726651983888" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4407" width="64" height="64"><path d="M831.7 369.4H193.6L64 602v290.3h897.2V602L831.7 369.4zM626.6 604.6c0 62.9-51 113.9-114 113.9s-114-51-114-113.9H117.5l103.8-198h582.5l103.8 198h-281zM502.2 131h39.1v140.6h-39.1zM236.855 200.802l27.647-27.647 99.419 99.418-27.648 27.648zM667.547 272.637l99.418-99.419 27.648 27.648-99.418 99.418z" p-id="4408"></path></svg>-->
<#--                <span style="margin-top: 10px">暂无数据</span>-->
<#--                <i-button type="primary" @click="refresh">刷新</i-button>-->
            </Content>
        </Layout>
    </div>
</script>
<script>
    Vue.component('j-empty', {
        template: '#empty-template',
        data() {
            return {
                name:'',
            }
        },
        methods:{
            refresh(){
            }
        }
    })
</script>

<style scoped>
    .layout-base{
        /*border: 1px solid #d7dde4;*/
        background: #f5f7f9;
        position: relative;
        border-radius: 4px;
        color: #000;
        text-align: center;
        overflow: hidden;
        width: 60%;
        margin: 0 auto;
    }

    .container{
        min-height: 400px;
        background-color: #f5f7f9;
        color: #000;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }
</style>