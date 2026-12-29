<#include "tree_select_radio.ftl">
<script type="text/x-template" id="left-category-tree-template">
  <div class="category" :style="{'max-height':leftHeight+'px'}">
    <Tree ref="leftTreeRef" tra :multiple="false" :data="categoryData" :load-data="loadData" :render="renderContent"
          @on-select-change="onLeftSelectChange"></Tree>
    <Dropdown @on-click="handleMenuCategoryClick" transfer ref="contentMenu" style="display: none;" trigger="click"
              placement="right-start">
      <DropdownMenu slot="list" style="min-width: 100px;">
        <DropdownItem name="add" class="tree-dropdown-add">
          <Icon type="ios-add"
                style="display: inline-block;margin-left: 2px;line-height:1px;font-size:20px;font-weight: bold"></Icon>
          <span>添加下级</span>
        </DropdownItem>
        <DropdownItem v-show="isShowEditAndDel" name="edit" class="tree-dropdown-add">
          <Icon class="ivu-icon ivu-icon-md-create"
                style="display: inline-block;margin-left: 2px;line-height:1px;font-size:16px;"></Icon>
          <span>编辑</span>
        </DropdownItem>
        <DropdownItem v-show="isShowEditAndDel" name="delete" class="tree-dropdown-add">
          <Icon type="ios-trash" style="display: inline-block;margin-left: 2px;line-height:1px;font-size:16px;"></Icon>
          <span>删除</span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
    <Modal :title="title" v-model="addAndEditModal" @on-ok="categoryOk" @on-cancel="categoryCancel" :loading="loading">
      <i-form ref="categoryRef" :model="formData" :label-width="100" :rules="ruleCustom" @submit.native.prevent="categoryOk">
        <Form-Item label="上级文件夹:" prop="parentId">
          <j-tree-select-radio ref="selectRadioRef" v-model="formData.parentId" :url="url" :init-value="parentId"
                               :hiddenNodeKey="hiddenNodeKey" @on-change="handleOnChange" title="请选择上级文件夹">
          </j-tree-select-radio>
        </Form-Item>
        <Form-Item label="文件夹名称:" prop="name">
          <i-input v-model="formData.name" placeholder="请填写文件夹名称"></i-input>
        </Form-Item>
      </i-form>
    </Modal>
  </div>
</script>
<script>
    Vue.component('j-left-category-tree', {
        template: '#left-category-tree-template',
        data() {
            return {
                //分类树的数据  
                categoryData: [],
                //弹窗的标题
                title: '新增',
                //弹窗显示或隐藏
                addAndEditModal: false,
                //表单数据
                formData: {
                    name: '',
                    parentId: null
                },
                nodeInfo: {},
                //分类树的form ref
                categoryRef: "",
                //下拉选择树的路径
                url: api.categoryTreeList,
                //是否显示树
                showTree: false,
                leftTreeRef: '',
                //选中的selectRowKeys
                selectRowKeys: [],
                selectKey: '',
                ruleCustom: {
                    name: [
                        {required: true, message: '请填写分类名称'}
                    ]
                },
                parentId: '',
                isUpdate: false,
                hiddenNodeKey: '',
                selectRadioRef: '',
                loading: true,
                isShowEditAndDel: false,
                authArray: [],
                posX: 0,
                posY: 0,
                locator: null,
                leftHeight: window.innerHeight - 184,
                //拖拽文件夹：字段id
                overNodeKey:'',
                //拖拽文件夹：拖拽的样式
                dragOverClass: 0,
            }
        },
        created() {
            if(roleAuthStr){
                this.authArray = roleAuthStr.split(",");
            }
            this.loadTreeRoot();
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
            renderContent(h, { node, root, data}) {
                let auth = this.authArray;
                let owenAuth = false;
                if(auth && auth.length > 0 && (auth.indexOf("admin") !== -1 || auth.indexOf("lowdeveloper") !== -1)) {
                    owenAuth = true;
                }
                return h('span', {
                    style: {
                        display: 'inline-flex',
                        width: '100%',
                        height: '30px',
                        alignItems: 'center',
                    //=================================begin 【QQYUN-9407】文件夹加排序 ====================================
                        // 取消文字选中
                        '-moz-user-select': owenAuth?'':'none',
                        '-webkit-user-select': owenAuth?'':'none',
                        '-o-user-select': owenAuth?'':'none',
                        '-ms-user-select': owenAuth?'':'none',
                        '-khtml-user-select':owenAuth?'':'none',
                        '-webkit-touch-callout': owenAuth?'':'none',
                        'user-select': owenAuth?'':'none'
                    },
                    class: {
                        'tree-drag-over': this.overNodeKey === data['id'] && this.dragOverClass === 0,
                        'tree-drag-over-top': this.overNodeKey === data['id'] && this.dragOverClass === -1 && this.nodeIndex === 0,
                        'tree-drag-over-bottom': this.overNodeKey === data['id'] && this.dragOverClass === 1
                    },
                    attrs: {
                        draggable: owenAuth
                    },
                    //=================================end 【QQYUN-9407】文件夹加排序 ====================================
                    on: {
                        contextmenu: (e) => {
                            e.preventDefault();
                            this.handleMergeTreeContextMenu(e, data);
                        },
                        //=================================begin 【QQYUN-9407】文件夹加排序 ====================================
                        // 拖拽
                        dragstart: () => this.handleDragStart(root, node, data),
                        dragenter: () => this.handleDragEnter(root, node, data),
                        dragover: () => this.handleDragOver(root, node, data),
                        dragleave: () => this.handleLeave(root, node, data),
                        dragend: () => this.handleDragEnd(root, node, data),
                        drop: () => this.handleDrop(root, node, data),
                        mousedown:()=>this.handleMousedown()
                        //=================================end 【QQYUN-9407】文件夹加排序 ====================================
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
                            fontSize: '14px'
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
                $http.get({
                    url: api.categoryTreeList,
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
                    url: api.categoryTreeList,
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
                let arr = []
                arr.push({
                    title: "文件夹",
                    id: "0",
                    value: "0",
                    children: []
                })
                let children = []
                if (ls && ls.length > 0) {
                    for (let item of ls) {
                        let params = {};
                        params = {
                            title: item.title,
                            id: item.id,
                            value: item.value,
                            parentId: item.pid,
                            sortNo: item.sortNo || 0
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
                    callback(children)
                } else {
                    if (children && children.length > 0) {
                        arr[0].loading = false;
                        arr[0].expand = true;
                        children[0].selected = true;
                        arr[0].children = JSON.parse(JSON.stringify(children))
                        this.categoryData = [...arr];
                        this.$emit("type-change", children[0].id);
                    } else {
                        this.categoryData = [...arr];
                    }
                }
            },
            /**
             * 列表下拉树 下拉菜单点击事件
             * @param data
             * @param value
             */
            handleCategoryClick(data, value) {
                this.$refs['categoryRef'].resetFields();
                this.hiddenNodeKey = "";
                let that = this;
                if (value === 'add') {
                    this.title = "新增";
                    this.formData = {
                        name: ""
                    };
                    if (data.id && data.id !== "0") {
                        this.formData.parentId = data.id;
                        this.parentId = data.id;
                    }
                    this.$refs.selectRadioRef.initTreeSelected('');
                    this.isUpdate = false;
                    this.addAndEditModal = true;
                } else if (value === 'edit') {
                    this.formData = {
                        id: data.id,
                        name: data.title,
                    };
                    if (data.parentId && data.parentId !== "0") {
                        this.formData.parentId = data.parentId;
                        this.parentId = data.parentId;
                    }else{
                        this.formData.parentId = 0;
                        this.parentId = 0;
                    }
                    this.hiddenNodeKey = data.id;
                    this.isUpdate = true;
                    this.addAndEditModal = true;
                    this.$refs.selectRadioRef.initTreeSelected(this.parentId);
                    this.title = "编辑";
                } else if (value === 'delete') {
                    this.$Modal.confirm({
                        title: '温馨提示',
                        content: '确定删除当前文件夹吗？',
                        closable: true,
                        onOk: () => {
                            $http.del({
                                contentType: 'json',
                                url: api.deleteCategoryTree,
                                data: {id: data.id},
                                success: (result) => {
                                    that.deleteChildren(result, this.categoryData);
                                }
                            });
                        }
                    });
                }
            },
            /**
             * 弹窗确定事件
             */
            categoryOk() {
                let that = this;
                that.loading = true;
                this.$refs.categoryRef.validate((valid) => {
                    if (valid) {
                        let url = this.isUpdate === true ? api.editCategoryTree : api.saveCategoryTree
                        if(!this.formData.parentId){
                            this.formData.parentId = "0";
                        }
                        $http.post({
                            url: url,
                            data: JSON.stringify(this.formData),
                            contentType: 'json',
                            success: (result) => {
                                if (that.isUpdate) {
                                    that.moveChildren(result, this.parentId, this.categoryData);
                                } else {
                                    that.addChildren(result, this.categoryData);
                                }
                                that.categoryCancel();
                            },
                        })
                    } else {
                        setTimeout(() => {
                            that.loading = false
                            that.$nextTick(() => {
                                that.loading = true
                            })
                        }, 0)
                    }
                })
            },
            categoryCancel() {
                this.addAndEditModal = false;
            },
            /**
             * 列表树点击事件
             */
            onLeftSelectChange(selectedKeys, item) {
                let isLoadChildren = false;
                if(item.expand === undefined && item.children){
                    isLoadChildren = true;
                } else {
                    //update-begin---author:wangshuai---date:2024-11-04---for:【QQYUN-9405】文件夹点击名称时不要展开/收起---
                    if (!item.expand) {
                        this.$set(item, 'expand', true)
                    }
                    //update-end---author:wangshuai---date:2024-11-04---for:【QQYUN-9405】文件夹点击名称时不要展开/收起---
                }
                if (selectedKeys.length === 0) {
                    item.selected = true;
                    if(isLoadChildren){
                        this.expend(item);
                    }
                    return;
                }
                let id = selectedKeys[0].id;
                if(isLoadChildren){
                    this.expend(item);
                }
                this.$emit("type-change", id);
                this.selectRowKeys = selectedKeys;
            },
            /**
             * 树值改变事件
             */
            handleOnChange(value) {
                this.formData.parentId = value;
            },
            /**
             * 清空选中种树的状态
             */
            clearSelected() {
                if (this.selectRowKeys && this.selectRowKeys.length > 0 && this.selectRowKeys[0]) {
                    this.selectRowKeys[0].selected = false;
                    //update-begin---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                    this.$set(this.selectRowKeys[0],'select',false)
                    //update-begin---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                } else {
                    //循环树结构，只循环一级和第二级，手动将selected设置成false
                    if (this.categoryData && this.categoryData.length > 0) {
                        this.categoryData.forEach(item => {
                            //判断子级是否为空，为空的情况下会报错
                            if(item.children && item.children.length>0){
                                item.children.forEach(children => {
                                    if (children.selected) {
                                        children.selected = false;
                                    }
                                })
                            }
                        })
                    }
                }
            },
            /**
             * 添加子节点
             *
             * @param data
             * @param categoryData
             */
            addChildren(data, categoryData) {
                if (!data.parentId || data.parentId === "0") {
                    //判断子级是否为空，为空的情况下会报错，为空代表文件夹已到最上级
                    if(!categoryData[0].children){
                        categoryData[0].loading = false;
                        categoryData[0]['children'] = [
                            {
                                title: data.name,
                                id: data.id,
                                value: data.id,
                            }
                        ];
                        //update-begin---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                        this.loadTreeRoot();
                        return;
                        //update-begin---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                    } else {
                        //update-begin---author:wangshuai---date:2024-10-08---for:【TV360X-2682】列表页，文件夹新建时在最后面，刷新页面到最前面了---
                        categoryData[0].children.unshift(
                        //update-end---author:wangshuai---date:2024-10-08---for:【TV360X-2682】列表页，文件夹新建时在最后面，刷新页面到最前面了---
                                {
                                    title: data.name,
                                    id: data.id,
                                    value: data.id,
                                }
                        );
                    }
                    this.expend(categoryData[0]);
                    return;
                }
                let parent = this.findParent(categoryData, data.parentId);
                if (parent) {
                   this.expend(parent);
                } else {
                   this.loadTreeRoot();
                }
            },
            /**
             * 刪除子节点
             *
             * @param data
             * @param categoryData
             * @param refresh 目的：是否需要刷新列表
             */
            deleteChildren(data, categoryData, refresh = true) {
                if(null == categoryData){
                    categoryData = this.categoryData;
                }
                //update-begin---author:wangshuai---date:2024-09-02---for: 如果当前删除的为已选中状态，需要将选中状态移动到同一个节点中的第一个节点---
                if (!data.parentId || data.parentId === "0") {
                    let children = [];
                    let isNeedSelected = false;
                    categoryData[0].children.forEach(item =>{
                        if(item.value !== data.id){
                            children.push(item);
                        }
                        if(item.value === data.id && item.selected === true){
                            isNeedSelected = true
                        }
                    })
                    //update-end---author:wangshuai---date:2024-09-02---for:如果当前删除的为已选中状态，需要将选中状态移动到同一个节点中的第一个节点---
                    if(!children || children.length === 0){
                        this.$delete(categoryData[0],'children');
                        this.$delete(categoryData[0],'loading');
                        this.$set(categoryData[0],'expand', false);
                        if(isNeedSelected){
                            categoryData[0].selected = true;
                        }
                        this.selectRowKeys = categoryData;
                    }else{
                        this.$set(categoryData[0],'children',children);
                        if(isNeedSelected === true){
                            this.$set(categoryData[0].children[0],'selected',true);
                            categoryData[0].children[0].selected = true;
                            this.selectRowKeys = categoryData[0].children[0];
                        }
                        if(refresh){
                            this.$emit("type-change", categoryData[0].children[0].id);
                        }
                    }
                    return;
                }
                let parent = this.findParent(categoryData, data.parentId);
                if (parent) {
                    let isNeedSelected = false;
                    let children = [];
                    //update-begin---author:wangshuai---date:2024-09-02---for:如果当前删除的为已选中状态，需要将选中状态移动到同一个节点中的第一个节点---
                    if (parent.children && parent.children.length > 0) {
                        parent.children.forEach(item =>{
                            if(item.value !== data.id){
                                children.push(item);
                            }
                            if(item.value === data.id && item.selected === true){
                                isNeedSelected = true
                            }
                        })
                        if(children.length> 0 && isNeedSelected){
                            //update-begin---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                            this.expend(parent,true,children[0].id)
                            if(refresh){
                              this.$emit("type-change",  children[0].id);
                            }
                            //update-end---author:wangshuai---date:2025-01-02---for:【QQYUN-10657】积木报表 文件夹选中了两个---
                        }
                    }
                    //update-end---author:wangshuai---date:2024-09-02---for:如果当前删除的为已选中状态，需要将选中状态移动到同一个节点中的第一个节点---
                    if (!children || children.length === 0) {
                        this.$delete(parent, 'children');
                        this.$delete(parent, 'loading');
                        this.$set(parent,'expand', false);
                        this.$emit("type-change", parent.id);
                        if(isNeedSelected){
                            this.$set(parent,'selected', true);
                            this.selectRowKeys = parent;
                        }
                        if(refresh){
                            this.$emit("type-change", parent.id);
                        }
                    }else{
                        this.$set(parent,'children', children);
                        if(refresh){
                            this.$emit("type-change", parent.children[0].id);
                        }
                    }
                } else {
                    this.loadTreeRoot();
                }
            },
            /**
             * 移动子节点
             */
            moveChildren(data, parentId, categoryData) {
                if(!categoryData){
                    categoryData = this.categoryData;
                }
                let parent = this.findParent(categoryData, data.parentId);
                let arr = {
                    id: data.id,
                    parentId: data.parentId,
                    title: data.name,
                    value: data.id
                }
                if (data.izLeaf) {
                    if (data.izLeaf === 0) {
                        arr.loading = false;
                        arr.children = [];
                    }
                } else {
                    arr.loading = false;
                    arr.children = [];
                }
                if (parent && parent.children && parent.children.length > 0) {
                    if(data.parentId == parentId){
                        //update-begin---author:wangshuai---date:2024-10-29---for:【TV360X-2855】如何调整目录的先后顺序：先按照修改时间来做---
                        this.expend(parent,false);
                        //update-end---author:wangshuai---date:2024-10-29---for:【TV360X-2855】如何调整目录的先后顺序：先按照修改时间来做---
                    } else {
                        if(parent.id === "0"){
                            this.expend(parent,false);
                        }else{
                            this.expend(parent,false);
                        }
                    }
                } else if(parent){
                    this.expend(parent,false);
                }
                if (parentId != data.parentId) {
                    let parent = this.findParent(categoryData, parentId);
                    if(!parent){
                        let children = categoryData[0].children.filter(item => item.id!== data.id);
                        this.$set(categoryData[0], 'children',children);
                        return;
                    }
                    if (parent.children && parent.children.length > 0) {
                        parent.children = parent.children.filter((item) => item.value !== data.id);
                    }
                    if (!parent.children || parent.children.length === 0) {
                        this.$delete(parent, 'children');
                        this.$delete(parent, 'loading');
                        this.$set(parent,'expand', false);
                    }
                    this.parentId = "";
                }
            },
            /**
             * 还原子节点
             */
            restoreChildren(data) {
                this.addChildren(data, this.categoryData);
            },
            /**
             * 递归函数来查找父节点
             *
             * @param nodes
             * @param value
             * @returns {*|null}
             */
            findParent(nodes, value) {
                for (let node of nodes) {
                    if (node.value === value) {
                        return node;
                    }
                    if (node.children) {
                        const found = this.findParent(node.children, value);
                        if (found) {
                            return found
                        }
                    }
                }
                return null;
            },
            /**
             * 右键菜单
             * 
             * @param event
             * @param node
             */
            handleMergeTreeContextMenu(event, node) {
                const { clientX , clientY, button } = event;
                if(button !== 2){
                    return;
                }
                let auth = this.authArray;
                if(auth && auth.length>0 && (auth.indexOf("admin") !==-1 || auth.indexOf("lowdeveloper") !==-1)){
                    let that = this;
                    this.nodeInfo = node;
                    if (node && node.value !== "0") {
                        this.isShowEditAndDel = true;
                    } else {
                        this.isShowEditAndDel = false;
                    }
                    this.parentId = "";
                    //update-begin---author:wangshuai---date:2024-09-02---for:【TV360X-2326】分类树需要修改的问题：右键优化---
                    if (this.posX !== clientX){
                        this.posX = clientX;
                    } 
                    if (this.posY !== clientY){
                        this.posY = clientY
                    }
                    this.createLocator();
                    this.$refs.contentMenu.currentVisible = !this.$refs.contentMenu.currentVisible;
                    //update-end---author:wangshuai---date:2024-09-02---for:【TV360X-2326】分类树需要修改的问题：右键优化---
                    // 建立监听（点击页面内任意空白区域关闭右键菜单）
                    let hiddenStructTreeContextMenu = function (e) {
                        document.body.removeEventListener("click", hiddenStructTreeContextMenu, false);
                    }
                    document.body.addEventListener("click", hiddenStructTreeContextMenu, false);
                }else{
                    return;
                }
            },
            /**
             * 菜单点击事件
             *
             * @param value
             */
            handleMenuCategoryClick(value) {
                this.handleCategoryClick(this.nodeInfo,value)
            },
            /**
             * 展开事件
             * 
             * @param isExpend 否许需要展开
             * @param item
             * @param value 需要选中的值
             */
            expend(item,isExpend = true,value = '') {
                $http.get({
                    url: this.url,
                    params: { parentId: item.id },
                    success: (ls) => {
                        let children = []
                        if (ls && ls.length > 0) {
                            for (let item of ls) {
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
                        if(children && children.length>0){
                            this.$set(item,'children',children);
                            this.$set(item,'loading',false);
                            if(isExpend){
                                this.$set(item,'expand',true);
                            }
                            if(value){
                                let filter = children.filter(item=>item.id === value);
                                this.$set(item,'expand',true);
                                this.$set(item,'selected',false);
                                this.$set(filter[0],'selected',true);
                                this.selectRowKeys = filter;
                                this.$emit("type-change", filter[0].id);
                            }
                        }
                 
                    }
                })
            },
            //update-begin---author:wangshuai---date:2024-09-02---for:【TV360X-2326】分类树需要修改的问题：右键优化---
            /**
             * 创建一个div设置一下偏移
             */
            createLocator () {
                // 获取Dropdown
                const contextmenu = this.$refs.contentMenu
                // 创建locator
                const locator = document.createElement('div')
                locator.style.cssText = "position:fixed;left:"+this.posX+"px;top:"+this.posY+"px";
                document.body.appendChild(locator)
                // 将locator绑定到Dropdown的reference上
                contextmenu.$refs.reference = locator
                this.locator = locator
            },
            //update-end---author:wangshuai---date:2024-09-02---for:【TV360X-2326】分类树需要修改的问题：右键优化---
            //update-begin---author:wangshuai---date:2024-09-10---for:【TV360X-2207】列表优化，点击左侧树右侧可以显示子级的文件夹---
            checkById(parentId,id){
                let findParent = [];
                if(parentId && parentId !== '0'){
                    findParent = this.findParent(this.categoryData,parentId);
                }else{
                    findParent = this.categoryData[0];
                }
                if(id && findParent && findParent.children){
                    let children = findParent.children;
                    let filter = children.filter((item)=> item.id === id);
                    if(filter && filter.length>0){
                        this.$set(findParent,'expand',true);
                        this.$set(findParent,'selected',false);
                        this.$set(filter[0],'selected',true)
                        this.selectRowKeys = filter
                        this.$emit("type-change", filter[0].id);
                    }else{
                        this.expend(findParent,true,id);
                    }
                }
            },
            //update-end---author:wangshuai---date:2024-09-10---for:【TV360X-2207】列表优化，点击左侧树右侧可以显示子级的文件夹---
            /**
             * 根据key设置选中状态
             * [TV360X-2127] 列表页-搜索 还原选中的key
             * @param value
             */
            selectedByKey(value){
                if(value){
                    if (this.selectRowKeys && this.selectRowKeys.length > 0 && this.selectRowKeys[0]) {
                        this.selectRowKeys[0].selected = true;
                    } else {
                        //循环树结构，只循环一级和第二级，手动将selected设成false
                        if (this.categoryData && this.categoryData.length > 0) {
                            this.categoryData.forEach(item => {
                                //判断子级是否为空，为空的情况下会报错
                                if(item.children && item.children.length>0){
                                    item.children.forEach(children => {
                                        if (children.id === value) {
                                            children.selected = true;
                                        }
                                    })
                                }
                            })
                        }
                    } 
                }
            },
            //=================================begin 【QQYUN-9407】文件夹加排序 ====================================
            /**
             * 设置拖拽样式
             *
             * @param data
             * @return {number|string}
             */
            setDragOverClass(data) {
                let pos = this.dropPosition
                if (this.overNodeKey !== data['id']) {
                    return;
                }
                if (pos === 0) {
                    return 0;
                } else if (pos === -1) {
                    return -1;
                } else if (pos === 1) {
                    return 1;
                }
                return;
            },
            /**
             * 开始拖拽以前，隐藏右键功能
             */
            handleMousedown() {
                this.$refs.contentMenu.currentVisible = false;
            },
            /**
             * 开始拖拽事件
             * @param root
             * @param node
             * @param data
             */
            handleDragStart(root, node, data) {
                this.dragstartNode = node;
                this.dragstartData = data;
            },
            /**
             * 拖拽停止（还未放到指定位置）
             * @param root
             * @param node
             * @param data
             */
            handleDragEnter(root, node, data) {
                this.overNodeKey = data['id'];
            },
            /**
             * 拖拉到当前节点上方时触发
             * @param root
             * @param node
             * @param data
             */
            handleDragOver(root, node, data) {
                const event = window.event;
                event.preventDefault();
                // 获取目标节点对应的角标
                if (!(node.nodeKey === 0)) {
                    const source_parentKey = root.find(el => el === node).parent;
                    const source_parent = root.find(el => el.nodeKey === source_parentKey).node;
                    this.nodeIndex = source_parent.children.indexOf(data);
                } else {
                    this.nodeIndex = '';
                }
                if (this.overNodeKey === data['id']) {
                    // 放置标识0，-1,1
                    this.dropPosition = this.calDropPosition(event);
                    this.dragOverClass = this.setDragOverClass(data);
                }
            },
            /**
             * 计算拖拽节点的放置方式0（作为目标节点的子节点），-1（放置在目标节点的前面）,1（放置在目标节点的后面）
             * @param e
             * @return {number}
             */
            calDropPosition(e) {
                let offsetTop = this.getOffset(e.target).top;
                let offsetHeight = e.target.offsetHeight;
                let pageY = e.pageY;
                let gapHeight = 0.2 * offsetHeight;
                if (pageY > offsetTop + offsetHeight - gapHeight) {
                    // 放在目标节点后面-同级
                    return 1;
                }
                if (pageY < offsetTop + gapHeight) {
                    // 放在目标节点前面-同级
                    return -1;
                }
                // 放在目标节点里面-作为子节点
                return 0;
            },
            /**
             * 获取元素到文档顶部和左边的距离
             * @param ele
             * @return {DOMRect|{top: number, left: number}}
             */
            getOffset(ele) {
                if (!ele.getClientRects().length) {
                    return {top: 0, left: 0}
                }
                let rect = ele.getBoundingClientRect()
                if (rect.width || rect.height) {
                    let doc = ele.ownerDocument
                    let win = doc.defaultView
                    let docElem = doc.documentElement
                    return {
                        // 元素距离视窗顶部距离，滚动高度，元素边框厚度
                        top: rect.top + win.pageYOffset - docElem.clientTop,
                        left: rect.left + win.pageXOffset - docElem.clientLeft
                    }
                }
                return rect
            },
            /**
             * 树拖拽鼠标离开
             */
            handleLeave() {
                this.dragOverClass = '';
            },
            /**
             * 拖拽结束时
             * @param root
             * @param node
             * @param data
             */
            handleDragEnd(root, node, data) {
                const event = window.event;
                event.preventDefault();
                this.dragOverClass = '';
            },
            /**
             * 释放到目标节点
             * @param root 根
             * @param node 移动的最终节点
             * @param data 移动的最终节点的数据
             */
            handleDrop(root, node, data) {
                window.event.preventDefault()
                //如果当前拖拽到自己里面，则不执行
                if (node === this.dragstartNode) {
                    return;
                }
                //判断是否为自己的子节点，子节点不允许拖拽
                const parentNodes = this.findAllParent(data, [root[0].node], [], 0)
                if (parentNodes && parentNodes.length > 0) {
                    for (let i = 0; i < parentNodes.length; i++) {
                        if (parentNodes[i]['id'] === this.dragstartNode.node['id']) {
                            return;
                        }
                    }
                }
                // 拖拽后的操作
                if (this.dragOverClass === 0) {
                    const sourceParentKey = root.find(el => el === this.dragstartNode).parent;
                    const sourceParent = root.find(el => el.nodeKey === sourceParentKey).node;
                    const sourceIndex = sourceParent.children.indexOf(this.dragstartData);
                    sourceParent.children.splice(sourceIndex, 1);
                    const targetChildren = data.children || []
                    targetChildren.unshift(this.dragstartData)
                    // 拖拽后修改被拖拽节点的parentValue
                    this.dragstartNode.node['parentId'] = data['id']
                    if (!data.children || data.children.length === 0) {
                        // 同级直接改变sortNo
                        this.updateSort(targetChildren, data.id);
                    } else {
                        // 同级直接改变sortNo
                        this.updateSort(targetChildren, "");
                    }
                    // 拖拽到目标节点下面或上面
                } else if (this.dragOverClass === 1 || this.dragOverClass === -1) {
                    //将原来的父节点的数据删除掉
                    const sourceParentKey = root.find(el => el === this.dragstartNode).parent;
                    const sourceParent = root.find(el => el.nodeKey === sourceParentKey);
                    const sourceChildren = sourceParent.node.children;
                    const index = sourceChildren.indexOf(this.dragstartData);
                    sourceChildren.splice(index, 1);
                    let targetParent = [];
                    // 判断目标节点是否是根节点
                    if (node.nodeKey === 0) {
                        targetParent = data.children;
                        // 改变拖拽节点父节点的值
                        this.dragstartNode.node['parentId'] = data.parentId;
                    } else {
                        // 目标节点的父节点
                        const targetParentKey = root.find(el => el === node).parent;
                        targetParent = root.find(el => el.nodeKey === targetParentKey).node.children;
                        // 改变拖拽节点父节点的值
                        this.dragstartNode.node['parentId'] = root.find(el => el.nodeKey === targetParentKey).node['id'];
                    }
                    const dataIndex = targetParent.indexOf(data);
                    //-1 代表是当前节点第一个文件夹的上方 1 代表在文件夹的下方
                    if (this.dragOverClass === 1) {
                        // 第n个位置添加
                        targetParent.splice(dataIndex + 1, 0, this.dragstartData);
                    } else if (this.dragOverClass === -1) {
                        // 第0个位置添加
                        targetParent.splice(0, 0, this.dragstartData);
                    }
                    let i = 0;
                    let updateSort = [];
                    //找到同级的key进行排序，将已修改的sortNo传给后台去更新
                    for (const dataIndex of targetParent) {
                        if (dataIndex['sortNo'] !== i) {
                            updateSort.push({id: dataIndex.id, sortNo: i});
                        }
                        i++;
                    }
                    //如果移动之前节点没有子节点，则刷新之前的父节点
                    if (sourceChildren.length === 0) {
                        //update-begin---author:wangshuai---date:2024-12-09---for:【QQYUN-10203】文件夹拖拽排序有时层级会错乱---
                        this.updateSort(updateSort, data.parentId || "0");
                      //update-end---author:wangshuai---date:2024-12-09---for:【QQYUN-10203】文件夹拖拽排序有时层级会错乱---
                    } else {
                        this.updateSort(updateSort, "");
                    }
                }
            },
            /**
             * 获取目标节点的所有父节点
             * @param node
             * @param tree
             * @param parentNodes
             * @param index
             * @return {*[]}
             */
            findAllParent(node, tree, parentNodes = [], index = 0) {
                if (!node || node.nodeKey === 0) {
                    return;
                }
                this.findMoveParent(node, parentNodes, tree);
                let parentNode = parentNodes[index];
                this.findAllParent(parentNode, tree, parentNodes, ++index);
                return parentNodes;
            },
            /**
             * 获取目标节点的所有父节点
             * @param node
             * @param parentNodes
             * @param tree
             */
            findMoveParent(node, parentNodes, tree) {
                for (let i = 0; i < tree.length; i++) {
                    let item = tree[i];
                    if (item['id'] === node['parentId']) {
                        parentNodes.push(item);
                        return;
                    }
                    if (item.children && item.children.length > 0) {
                        this.findMoveParent(node, parentNodes, item.children);
                    }
                }
            },
            /**
             * 更新排序
             *
             * @param data 最终拖拽的数据
             * @param parentId 需要刷新的父级节点
             */
            updateSort(data, parentId = "") {
                let that = this;
                //需要更新的sort
                let dragstartData = this.dragstartData;
                $http.post({
                    url: api.folderSort,
                    data: JSON.stringify({
                        dragstartData: JSON.stringify({
                            id: dragstartData.id,
                            parentId: dragstartData.parentId
                        }), updateSort: JSON.stringify(data), type: this.dragOverClass
                    }),
                    contentType: 'json',
                    success: (res) => {
                        if (parentId) {
                            let findParent = that.findParent(this.categoryData, parentId);
                            //展开拖拽节点
                            that.expend(findParent, true);
                        }
                    }
                })
            },
        }
        //=================================end 【QQYUN-9407】文件夹加排序 ====================================
    })
</script>

<style scoped>
    .category {
        padding: 0 10px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-right: 10px;
        overflow-y: auto;
        .tree-drag-over {
            background-color: #5295E7;
            color: white;
        }
        .tree-drag-over-top {
            border-top: 1px #5295E7 solid!important;
            border-radius: 0!important;
        }
        .tree-drag-over-bottom {
            border-bottom: 1px #5295E7 solid!important;
            border-radius: 0!important;
        }
    }

    .category .ivu-tree-arrow {
        margin-top: 6px;
    }

    .category .ivu-tree-title {
        text-align: left;
        width: 100%;
    }

    .category-select-tree .ivu-tree-title {
        width: calc(100% - 30px);
    }

    .tree-dropdown-add {
        font-size: 12px !important;
        color: rgb(82, 72, 72);
        text-align: left;
        padding: 0;
        line-height: 30px;
        height: 30px;
    }
</style>