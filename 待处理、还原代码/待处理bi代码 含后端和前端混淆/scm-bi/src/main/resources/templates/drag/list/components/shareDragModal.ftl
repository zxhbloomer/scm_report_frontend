<script type="text/x-template" id="shareModal">
    <div>
        <Modal v-model="visible" title="分享链接" :footer-hide="true">
            <i-form ref="dragPageForm" label-position="left">
                <form-item label="预览链接:" style="display: flex">
                    <i-input v-model="shareUrl" readonly style="min-width: 400px">
                        <template #append>
                            <Button type="primary" @click="copyClick"><i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i></Button>
                            <Button type="primary" @click="goShare"><i class="ivu-icon ivu-icon-md-log-in" style="font-size: 16px"></i></Button>
                        </template>
                    </i-input>
                </form-item>
            </i-form>
            <div style="display: flex; justify-content: flex-end;">
                <i-button @click="handleCopy('sql')">复制SQL</i-button>
<#--                <i-button type="primary" @click="handleCopy('menu')" style="margin-left: 10px">复制菜单</i-button>-->
            </div>
        </Modal>
    </div>
</script>
<script>
    Vue.component('j-share-modal', {
        template: '#shareModal',
        data() {
            return {
                id: "",
                visible: false,
                shareUrl: "",
                dragObj: {}
            }
        },
        methods: {
            show(url,obj) {
                this.shareUrl = url;
                this.dragObj = {...obj}
                this.visible = true;
            },
            //确定事件
            handleOk() {
                this.visible = false
            },
            goShare(){
                window.open(this.shareUrl,"_blank")
            },
            copyClick(){
                let textarea = document.createElement('textarea');
                textarea.value =  this.shareUrl;
                document.body.appendChild(textarea);
                textarea.select(); // 选择对象;
                document.execCommand("Copy"); // 执行浏览器复制命令
                document.body.removeChild(textarea)
                this.$Message.success('复制成功');
            },
            handleCopy(type){
                const insertMenuSql = "INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)"
                               +"VALUES ('"+ this.dragObj.id+ "', NULL, '"+this.dragObj.name+ "', '/jimubi/view/"+this.dragObj.id+ "', '"+this.getMenuUrl()+"', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 1, 0, 0, 0, NULL, '1', 0, 0, 'admin', null, NULL, NULL, 0)";
                let url = type=='sql'?insertMenuSql:this.shareUrl;
                let textarea = document.createElement('textarea');
                textarea.value =  url;
                document.body.appendChild(textarea);
                textarea.select(); // 选择对象;
                document.execCommand("Copy"); // 执行浏览器复制命令
                document.body.removeChild(textarea)
                this.$Message.success('复制成功');
            },
            getMenuUrl(){
                return "{{ window._CONFIG[''domianURL''] }}/jimubi/share/view/"+ this.dragObj.id;
            }
        }
    })
</script>
