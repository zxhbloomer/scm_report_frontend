<script type="text/x-template" id="tree-select-radio-template">
  <div class="category-tree" :style="{'width': defaultWidth,display: 'inline-block'}">
    <div class="ivu-select ivu-select-single" @mouseleave="mouseleave1">
      <div tabindex="0" class="ivu-select-selection">
        <div @mouseover="mouseover" @mouseleave="mouseleave">
          <div @click="treeSelectContentShow" style="line-height: 23px;height: 25px">
            <span v-if="!showValue" class="ivu-select-placeholder">{{title}}</span>
            <span v-else class="ivu-select-selected-value">{{showValue}}</span>
          </div>
          <i :class="'ivu-icon ivu-icon-' +iconVal+ ' ivu-select-arrow'" @click="clickIcon"></i>
        </div>
        <div @mouseover="mouseover1" @mouseleave="mouseleave1" v-show="showTree" class="ivu-select-dropdown"
             style="max-height: 200px;overflow-y:auto;z-index:9999;margin-top: 6px;min-width:100%;width: auto">
          <Tree class="category-select-tree" :data="formTreeData"
                :load-data="loadData" @on-select-change="onSelectChange" style="padding: 0 10px" :render="renderContent"></Tree>
        </div>
      </div>
    </div>
  </div>
</script>
<script>
    Vue.component('j-tree-select-radio', {
        template: '#tree-select-radio-template',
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
            //下拉框的默认高度
            defaultWidth: {
                type: String,
                default: "100%"
            },
            //提示文本
            title: {
                type: String,
                default: "请选择所属文件夹"
            },
            //类型
            sourceType: {
                type: String,
                default: "screen"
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
                //下拉框的图标
                iconVal: 'ios-arrow-down',
                //记录上一个图表
                iconNewVal: 'ios-arrow-down',
                //是否显示树
                showTree: false,
                inputOver: false,
                treeOver: false,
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
                        height: '30px',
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
                                lineHeight: '20px',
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
              $Http.get({
                    url: api.categoryList,
                    params: {
                      sourceType: this.sourceType
                    },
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
                    parentId: item.id,
                    sourceType: this.sourceType
                }
                $Http.get({
                    url: api.categoryList,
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
              console.log("ls",ls)
                let children = []
                //update-begin---author:wangshuai---date:2024-09-02---for:【TV360X-2327】积木平台，新建无法选择文件夹---
                //默认一个空的文件夹
                let arr = []
                if(this.isNeedDefaultFolder){
                    arr.push({
                        title: "文件夹",
                        id: "0",
                        value: "0",
                        children: []
                    })
                    if(this.initValue === "0"){
                        this.selectRowKeys = arr;
                        arr[0].selected = true;
                    }
                }
                //update-end---author:wangshuai---date:2024-09-02---for:【TV360X-2327】积木平台，新建无法选择文件夹---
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
                        if (this.initValue && this.initValue === item.value) {
                            params.selected = true;
                            this.selectRowKeys = [{
                                ...params
                            }];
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
                    //update-begin---author:wangshuai---date:2024-09-02---for:【TV360X-2327】积木平台，新建无法选择文件夹---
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
                    //update-end---author:wangshuai---date:2024-09-02---for:【TV360X-2327】积木平台，新建无法选择文件夹---
                }
                console.log("formTreeData",this.formTreeData)
            },
            /**
             * 点击下拉框显示或者隐藏树
             *
             */
            treeSelectContentShow() {
                if (this.showTree) {
                    this.showTree = false
                } else {
                    this.showTree = true
                }
                if (this.iconNewVal === 'ios-arrow-down') {
                    this.iconNewVal = 'ios-arrow-up';
                } else if (this.iconNewVal === 'ios-arrow-up') {
                    this.iconNewVal = 'ios-arrow-down';
                }
            },
            /**
             * 图标点击事件
             */
            clickIcon() {
                if (this.iconVal === 'ios-close-circle') {
                    this.removeVal()
                } else {
                    this.treeSelectContentShow()
                }
            },
            /**
             * 图标点击移除事件
             *
             * @param index
             */
            removeVal(index) {
                this.showValue = "";
                this.$emit('on-change', "");
            },
            mouseover() {
                this.inputOver = true;
                this.iconVal = "ios-close-circle"
            },
            mouseleave() {
                this.inputOver = false;
                this.iconVal = this.iconNewVal;
                setTimeout(() => {
                    if (this.treeOver === false) {
                        this.iconNewVal = "ios-arrow-down";
                        this.iconVal = this.iconNewVal;
                        this.showTree = false;
                    }
                }, 200)
            },
            mouseover1() {
                this.treeOver = true;
            },
            mouseleave1() {
                this.treeOver = false;
                setTimeout(() => {
                    if (this.inputOver === false) {
                        this.showTree = false
                    }
                }, 200)
            },
            /**
             * 树节点点击事件
             */
            onSelectChange(value, item) {
                if (value && value.length > 0) {
                    this.showValue = value[0].title;
                } else {
                    item.selected = true;
                    //避免第二次选中的时候树列表选中数据没有改变
                    this.showValue = this.selectRowKeys[0].title
                    this.$emit('on-change', this.selectRowKeys[0].id);
                    return;
                }
                this.showTree = false;
                this.iconNewVal = 'ios-arrow-down';
                this.iconVal = this.iconNewVal;
                this.selectRowKeys = value;
                this.$emit('on-change', value[0].id);
            },
            initTreeSelected(value) {
                if (value) {
                    //如果为0，说明是最上级的文件夹
                    if(this.isNeedDefaultFolder && value === "0"){
                        this.showValue = '文件夹';
                        this.loadTreeRoot();
                        return;
                    }
                    $Http.get({
                        url: api.getCategoryById,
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
            }
        },
    })
</script>
<style scoped="">
    .category-select-tree .ivu-tree-title {
        width: calc(100% - 30px);
    }

    .category-tree .ivu-tree-arrow {
        margin-top: 5px;
    }

    .category-tree .ivu-tree-title {
        text-align: left;
        width: 100%;
    }

    .category-select-tree .ivu-tree-title {
        width: calc(100% - 30px);
    }
    .category-tree .ivu-tree-title-selected{
        background-color: #d5e8fc !important;
    }
</style>