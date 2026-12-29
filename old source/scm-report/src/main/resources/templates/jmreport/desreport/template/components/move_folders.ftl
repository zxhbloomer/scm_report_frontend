<#--移动文件夹-->
<script type="text/x-template" id="move-folders-template">
  <div class="move-category-tree">
     <Tree class="move-category-select-tree" :data="formTreeData" :load-data="loadData" @on-select-change="onSelectChange" style="padding: 0 10px" :render="renderContent"></Tree>
  </div>
</script>
<script>
    Vue.component('j-move-folders', {
        template: '#move-folders-template',
        props: {
            //值
            initValue: {
                type: String
            },
            //访问树的路径
            url: {
                type: String
            },
            //是否过滤掉key
            hiddenNodeKey: {
                type: String,
                default: ""
            },
            //是否需要默认文件夹
            isNeedDefaultFolder:{
                type: Boolean,
                default: true
            }
        },
        watch: {
            initValue: {
                immediate: true,
                handler: function () {
                    if (this.initValue) {
                        this.initTreeSelected(this.initValue);
                    } else {
                        this.showValue = "";
                    }
                }
            },
            hiddenNodeKey: {
                immediate: true,
                handler: function () {
                    if (this.hiddenNodeKey && !this.initValue) {
                        this.loadTreeRoot();
                    }
                }
            },
        },
        data() {
            return {
                //分类树的数据
                formTreeData: [],
                //显示文本
                showValue: '',
                selectRowKeys:[]
            }
        },
        methods: {
            /**
             * 渲染树结构
             *
             * @param h
             * @param root
             * @param node
             * @param data
             * @returns {*}
             */
            renderContent(h, {data}) {
                return h('span', {
                    style: {
                        display: 'inline-flex',
                        width: '100%',
                        height: '25px',
                        alignItems: 'center',
                    },
                    on: {
                        contextmenu: (e) => {
                            e.preventDefault();
                            this.handleMergeTreeContextMenu(e, data);
                        },
                    }
                }, [
                    h('span', {
                        style: {
                            width: "calc(100% - 30px)",
                            display: "inline-flex",
                            "white-space": "nowrap",
                            "text-overflow": "ellipsis",
                            "text-wrap": "nowrap",
                            overflow: "hidden",
                            fontSize: '14px',
                            "align-items": 'center'
                        },
                        domProps: {
                            title: data.title
                        },
                        title: data.title
                    }, [
                        h('Icon', {
                            props: {
                                type: 'ios-folder'
                            },
                            style: {
                                marginRight: '8px',
                                lineHeight: '25px',
                                color: '#ffce45'
                            }
                        }),
                        h('span', data.title)
                    ]),
                ])
            },
            /**
             * 加载父节点
             */
            loadTreeRoot() {
                $http.get({
                    url: this.url,
                    success: (res) => {
                        this.setTreeData(res);
                    }
                })
            },
            /**
             * 加载子节点
             *
             * @param item
             * @param callback
             */
            loadData(item, callback) {
                let params = {
                    parentId: item.id
                }
                $http.get({
                    url: this.url,
                    params: params,
                    success: (res) => {
                        this.setTreeData(res, callback);
                    }
                })
            },
            /**
             * 设置树的数据
             * @param ls
             * @param callback
             */
            setTreeData(ls, callback) {
                let children = []
                //默认一个空的文件夹
                let arr = []
                if(this.isNeedDefaultFolder){
                    arr.push({
                        title: "文件夹",
                        id: "0",
                        value: "0",
                        children: [],
                        selected: true,
                        expand: true
                    })
                    this.selectRowKeys = arr;
                    this.$emit("on-change", "0");
                }
                if (ls && ls.length > 0) {
                    for (let item of ls) {
                        if (this.hiddenNodeKey && this.hiddenNodeKey === item.value) {
                            continue;
                        }
                        let params = {};
                        params = {
                            title: item.title,
                            id: item.id,
                            value: item.value,
                            parentId: item.pid
                        }
                        if (item.izLeaf) {
                            if (item.izLeaf === 0) {
                                params.loading = false;
                                params.children = [];
                            }
                        } else {
                            params.loading = false;
                            params.children = [];
                        }
                        children.push(params);
                    }
                }
                if (callback) {
                    if (children && children.length > 0) {
                        callback(children)
                    } else {
                        callback([]);
                    }
                } else {
                    if (children && children.length > 0) {
                        if(this.isNeedDefaultFolder){
                            arr[0].children = JSON.parse(JSON.stringify(children))
                            this.formTreeData = [...arr];
                        }else{
                            this.formTreeData = JSON.parse(JSON.stringify(children))
                        }
                    } else {
                        if(this.isNeedDefaultFolder){
                            this.formTreeData = [...arr];
                        }
                    }
                }
            },
            /**
             * 树节点点击事件
             */
            onSelectChange(selectedKeys, item) {
                let isLoadChildren = false;
                if(item.expand === undefined && item.children){
                    isLoadChildren = true;
                } else {
                    this.$set(item,'expand',!item.expand)
                }
                if (selectedKeys.length === 0) {
                    item.selected = true;
                    if(isLoadChildren){
                        this.expend(item,true,this.selectRowKeys[0].id);
                    }
                    return;
                }
                let id = selectedKeys[0].id;
                if(isLoadChildren){
                    this.expend(item,true,item.id);
                }
                this.$emit("on-change", id);
                this.selectRowKeys = selectedKeys;
            },
            /**
             * 展开事件
             *
             * @param isExpend 否许需要展开
             * @param parent 父级的数据
             * @param value 需要选中的值
             */
            expend(parent,isExpend = true) {
                $http.get({
                    url: this.url,
                    params: { parentId: parent.id },
                    success: (ls) => {
                        let children = []
                        if (ls && ls.length > 0) {
                            for (let item of ls) {
                                let params = {};
                                if (this.hiddenNodeKey && this.hiddenNodeKey === item.value) {
                                    this.$delete(parent,'loading');
                                    this.$delete(parent,'children');
                                    continue;
                                }
                                params = {
                                    title: item.title,
                                    id: item.id,
                                    value: item.value,
                                    parentId: item.pid
                                }
                                if (item.izLeaf) {
                                    if (item.izLeaf === 0) {
                                        params.loading = false;
                                        params.children = [];
                                    }
                                } else {
                                    params.loading = false;
                                    params.children = [];
                                }
                                children.push(params);
                            }
                        }
                        if(children && children.length>0){
                            this.$set(parent,'children',children);
                            this.$set(parent,'loading',false);
                            if(isExpend){
                                this.$set(parent,'expand',true);
                            }
                        }

                    }
                })
            },
            /**
             * 初始化树选择
             * @param value
             */
            initTreeSelected(value) {
                if (value) {
                    //如果为0，说明是最上级的文件夹
                    if(this.isNeedDefaultFolder && value === "0"){
                        this.showValue = '文件夹';
                        this.loadTreeRoot();
                        return;
                    }
                    $http.get({
                        url: api.getById,
                        params: {id: value},
                        success: ((res) => {
                            if (res && res.name) {
                                this.showValue = res.name;
                            }
                            this.loadTreeRoot();
                        })
                    })
                } else {
                    this.showValue = "";
                    this.loadTreeRoot();
                }
            },
            //清空显示的值
            clearShowValue(){
                this.showValue = "";
                this.$emit('on-change', "");
            }
        },
    })
</script>
<style scoped>
    .move-category-select-tree{
        height: 400px;
        max-height: 400px;
        overflow-y: auto;
    }
    .move-category-select-tree .ivu-tree-title {
        width: calc(100% - 30px) !important;
    }
    .move-category-select-tree .ivu-tree-arrow{
        margin-top: 0;
        position: relative;
        top: -2px;
    }
    .move-category-select-tree .ivu-tree-title {
        text-align: left;
        width: 100%;
    }
    
    .move-category-select-tree .ivu-tree-title-selected{
        background-color: #d5e8fc !important;
    }
</style>