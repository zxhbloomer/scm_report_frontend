<#assign CACHE_VERSION = "v=1736231838.10">
<#assign config_id = "${id!''}">
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>积木报表—免费可视化Web报表工具</title>

    <script>
        let base = "${base}";
        let baseFull = "${base}"+"${customPrePath}";
        reportConfigString = '${reportConfig}';
        <#-- update-begin---author:chenrui ---date:20241025  for：[TV360X-2657]【积木报表】集成版付费去logo功能---------- -->
        // 自定义logo
        let customLogo = ${customLogo!'{}'};
        if(customLogo && customLogo.enable){
            let title = '报表设计';
            if (customLogo.title) {
                title = title + "—" + customLogo.title;
            }
            document.title = title;
        }
        <#-- update-end---author:chenrui ---date:20241025  for：[TV360X-2657]【积木报表】集成版付费去logo功能---------- -->
        /**
         * 获取url参数
         */
        function getRequestUrl() {
            var url = location.search;
            var theRequest = new Object();
            if (url.indexOf("?") != -1) {
                var str = url.substr(1);
                strs = str.split("&");
                for(var i = 0; i < strs.length; i++) {
                    theRequest[strs[i].split("=")[0]]=decodeURI(strs[i].split("=")[1]);
                }
            }
            return theRequest;
        }

        let token = getRequestUrl().token;
        if (token == "" || token == null){
            token = window.localStorage.getItem('JmReport-Access-Token');
        }
        window.localStorage.setItem('JmReport-Access-Token',token);

        //update-begin---author:wangshuai ---date:20220708  for：[JMREP-2661]多租户权限集成------------
        let tenantId = getRequestUrl().tenantId;
        if("" == tenantId || null == tenantId){
            tenantId = window.localStorage.getItem('JmReport-Tenant-Id');
        }
        window.localStorage.setItem('JmReport-Tenant-Id',tenantId);
        //update-end---author:wangshuai ---date:20220708  for：[JMREP-2661]多租户权限集成------------
    </script>
    <!--引入公共资源-->
    <#include "./common/resource.ftl">
    <link rel="stylesheet" href="${base}${customPrePath}/jmreport/desreport_/corelib/report.css?${CACHE_VERSION}">
    <link rel="stylesheet" href="${base}${customPrePath}/jmreport/desreport_/corelib/jmsheet.css?${CACHE_VERSION}">
    <link rel="shortcut icon" href="${base}${customPrePath}/jmreport/desreport_/corelib/logo.png?${CACHE_VERSION}" type="image/x-ico">
    <script src="${base}${customPrePath}/jmreport/desreport_/corelib/jmsheet.js?${CACHE_VERSION}"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/corelib/locale/zh-cn.js?${CACHE_VERSION}"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/jquery/jquery-3.4.1.min.js"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/cdn/html2canvas/html2canvas.min.js"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/cdn/html2canvas/canvas2image.js"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/js/config/chart_type_list.js?${CACHE_VERSION}"></script>
    <script src="${base}${customPrePath}/jmreport/desreport_/js/config/map_type_list.js?${CACHE_VERSION}"></script>
    <!--引入自定义组件-->
    <#include "./template/index.ftl">
    <style>
        /* 隐藏颜色选择器下拉的确定 */
        .freeze-modal .ivu-color-picker-picker .ivu-color-picker-confirm{
            .ivu-btn-primary{
                display: none;
            }
            .ivu-color-picker-confirm-color-editable{
                right:55px
            }
        }
        .rightPadding {
            .ivu-table tr:last-child td {
                border-bottom: 0px solid #e8eaec;
            }
            .ivu-table:before{
                height: 0px;
            }
            .ivu-tabs-bar{
                margin-bottom: 0px;
            }
        }
        .ivu-divider-inner-text{
            font-size: 11px;
            font-weight: normal;
            .jimu-tooltip{
                float: none;
                .help-margin {
                    margin-right: 0;
                }
            }
        }
        .ivu-divider-horizontal{
            margin: 8px 0;
        }
        .ivu-form-item {
            margin-bottom: 10px;
            vertical-align: top;
            zoom: 1;
        }
        .ivu-menu-vertical.ivu-menu-light:after {
            content: '';
            display: block;
            width: 1px;
            height: 100%;
            background: #ffffff;
            position: absolute;
            top: 0;
            bottom: 0;
            right: 0;
            z-index: 1;
        }
        .vertical-center-modal{
            width: 100%;
            height: 100%;
        }
        .ivu-select-dropdown.ivu-transfer-no-max-height {
            max-height: none;
            margin-left: 142px;
        }

        .ivurow{
            position: relative;
            margin-left: 0;
            margin-right: 0;
            margin-bottom: 5px;
            height: auto;
            zoom: 1;
            display: -webkit-inline-box;
        }
        .ivu-col > div.chart-active{
            border-color: blue;
            box-shadow: 0px 0px 8px blue;
        }
        .ivu-col > div.chart-selected{
            border-color: blue !important;
            box-shadow: 0px 0px 8px blue;
        }

        .chart-modal-content .ivu-tabs-tabpane{
            padding: 0 0 0 8px;
        }
        #dataTree{
            margin-left: 25px;
        }
        .no-allowed{
            cursor: not-allowed;
           /* pointer-events: none;*/
        }

        .no-allowed:after {
            position: absolute;
            width: 200px;
            height: 150px;
            top: 0;
            left: 0;
            content: "";
            background: #fff;
            opacity: 0.65;
            z-index: 5;
            filter: alpha(opacity=40);
        }
        .colorPicker{
            width: 200%;

        }
        .colorPicker .ivu-color-picker-input{
            width: 20px;
            height: 20px;
        }
        .colorPicker .ivu-color-picker-color{
            margin-left: -5px;
            margin-top: -2px;
        }
        .iSelect{
            width: 145px !important;
        }
        .datastyle{
            margin-bottom: 10px;
        }
        .blockDiv{
            margin-left: 31px;margin-top: -10px;font-size: 12px;color: #000;
        }

        .jm-rp-left-container{
            position: absolute;
            top: 0;
            left: 0;
        }
        .jm-rp-right-container{
            position: absolute;
            top: 0;
            right: 0;
        }
        .jm-rp-designer{
            position: absolute;
            left: 245px;
            width: calc(100% - 520px)
        }
        .jm-rp-designer.left{
            left: 20px;
            width: calc(100% - 294px)
        }
        .jm-rp-designer.right{
            left: 245px;
            width: calc(100% - 265px)
        }
        .jm-rp-designer.all{
            left: 20px;
            width: calc(100% - 40px)
        }
        [v-cloak] {
            display: none;
        }
        .ivu-poptip-popper {
            min-width: 100px;
        }
        .ivu-poptip-body-content-word-wrap {
            text-align: center;
        }

        /*加载效果*/
        .zindex-top{
            z-index: 999;
        }
        .zindex-top .ivu-icon-ios-loading{
            animation: cycle-spin 1s linear infinite;
        }
        @keyframes cycle-spin {
            from { transform: rotate(0deg);}
            50%  { transform: rotate(180deg);}
            to   { transform: rotate(360deg);}
        }
        .ivurow>p{
            padding-top: 3px;
        }
        .dataSource .ivu-table:before{
           background-color:  #ffffff !important;
        }
        .match_setting .ivu-table:before{
           background-color:  #ffffff !important; 
        }
        .pictorial-icon-upload{
            position: relative;
        }
        .pictorial-icon-upload>.cover{
            display: none;
            position: absolute;
            top: 0;
            bottom: 0;
            width: 67px;
            left: 0;
            right: 0;
            border-radius:3px;
            text-align: center;
            background: rgba(0,0,0,.6);
        }
        .pictorial-icon-upload:hover .cover{
            display: block;
        }
        .cover i{
            color: #fff;
            font-size: 20px;
            cursor: pointer;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        .ivu-tooltip-inner {
            font-size: 12px;
            padding: 2px 8px;
            min-height: 24px;
        }
        .ivu-menu-opened>.ivu-menu-submenu-title{
            color:#2d8cf0;
        }
        .ivu-tree-title-selected{
            background: none;
        }
        #dataTree .ivu-tree-title{
            padding:0;
        }

        /*样式调整 输入框小一点 -begin*/
        .little-input .ivu-input{
            padding: 3px 7px;
            height: 28px;
            border-radius: 3px;
        }
        .little-input .ivu-select-selection,
        .little-input .ivu-select-placeholder,
        .little-input .ivu-select-selected-value{
            height: 28px !important;
            line-height: 28px !important;
        }

        .little-input .ivu-input-prefix i,
        .little-input .ivu-input-suffix i{
            line-height: 28px !important;
        }
        /*样式调整 输入框小一点 -begin*/

        .excel-backgroud-st>.ivu-upload{
            display: block !important;
        }

        /*删除弹窗样式 -begin*/
        .modal-body-del {
            padding: 15px 0 0 15px;
            font-size: 13px;
            font-weight:400;
            border-top: 1px solid #e8e8e8;
            /*border-bottom: 1px solid #e8e8e8;*/
        }
        /*删除弹窗样式-end*/
        
        /*自定义表达式样式 -begin*/
        .expression .fontColor{
            color:#666;
            font-size: 14px;
        }
        .expression .descrFontColor{
            color: #999;
            font-size: 14px;
        }
        .expression .ivu-modal-body{
            background: rgb(248,248,248);
        }  
        .expression .expressionInput textarea{
            height: 100px;
        }  
        .expression .expressionHeight textarea{
            height: calc(45vh);
        }
        .expression .functionDiv{
            height: 200px;
            border: 1px solid #dcdee2;
            background: #ffffff;
        }
        .expression .leftFunction{
            cursor: pointer;
        }
        .expression .leftFunctionSelect{
            cursor: pointer;
            background: #dcdee2;
        }
        .expression .functionDiv span{
            margin-left: 10px;
        }     
        .expression .childrenDiv{
            height: 200px;
            border: 1px solid #dcdee2;
            background: #ffffff;
            overflow-y: auto;
            margin-left: 10px;
        }
        .expression .childrenDiv span{
            margin-left: 10px;
        }
        .expression .activeItem{
            cursor: pointer;
        }
        .expression .rightFunctionSelect{
            cursor: pointer;
            background: #dcdee2;
        }
        .ivu-btn-primary button{
            color: white !important;
        }
        .expression .ivu-input:focus{
            border-color: #dcdee2 !important;
            -webkit-box-shadow:none !important;
            box-shadow: none !important;
        }
        .expression .ivu-input:hover{
            border-color: #dcdee2 !important;
        }
        .interpretation{
            margin-left: 10px;
        }
        .interpretation p{
            font-size: 12px;
            color:#888;
            word-wrap: break-word;
            overflow-wrap: break-word;
        }
        /*自定义表达式样式 -end*/

        /*去掉 excel div块的间距 使其贴住浏览器边线*/
        #tableDiv .ivu-card-body{padding: 0}
        #tableDiv .layout-content{margin: 0}
        .jm-noScroll{ overflow: hidden; }
        #propsDiv .ivu-card-body{padding: 16px 0 16px 8px !important;}
        /*update-begin--Author:wangshuai  Date:20210226 for：修改设计页面左右两侧的样式-------------------*/
        .ivu-select-dropdown{
            z-index: 999;
            max-height:230px;
        }
        .dataSourceForm .ivu-form-item-label{
            font-size: 12px;
        }
        .dataSourceForm .ivu-select-single .ivu-select-selection .ivu-select-selected-value{
            font-size: 12px;
        }
        .rightFontSize{
            font-size: 12px !important; 
        }
        .rightFontSize .ivu-input{
            font-size: 12px;
        } 
        .rightFontSize .ivu-table-cell{
            font-size: 12px;
        }
        /*右侧有两个文字的时候input的宽度*/
        .twoInputWidth{
            margin-left: 4px;
            width: 165px !important;
        }
        .threeInputWidth{
            margin-left: 15px;
            width: 70% !important;
        }
        .fourInputWidth{
            margin-left: 4px;
            width: 70% !important;
        }
        .bothTwoInputWidth{
            margin-left: 4px;
            width: 62px !important;
            .ivu-input{
                padding-right:3px !important;
            }
        }
        /*向上边距*/
        .basicSettingTop{
            margin-top: 15px;
        }
        #dataTree .ivu-tree ul{
           font-size: 13px; 
        }
        #dataTree .ivu-tree .ivu-tooltip-rel{
            overflow: hidden;
            display: block;
            text-overflow: ellipsis;
            max-width: 196px;
        }
        #dataTree .ivu-btn-icon-only.ivu-btn-small{
            position: relative;
        }
        #dataTree .ivu-tree-title{
           width: 100%;
        }     
        .reportIfo .ivu-menu-submenu-title{
           width: 224px;
        }
        .rightPadding .ivu-card-body {
            padding: 8px;
        }   
        .rightPadding .ivu-form-item-content {
            display: flex;
        }
        .rightPadding  .ivu-menu-vertical .ivu-menu-submenu-title{
            padding:6px 0;
        } 
        .stylePadding  .ivu-menu-vertical .ivu-menu-submenu-title{
            padding:14px 30px;
        }
        .colorHeight .ivu-input-hide-icon .ivu-input-icon-normal+.ivu-input{
            height: 24px !important;
        }
        .basic .ivu-menu-submenu-title{
            width: 255px;
        }
        /*update-end--Author:wangshuai  Date:20210226 for：修改设计页面左右两侧的样式-------------------*/
        .ivu-table-header table{
            width: 100% !important;
        }
        .icnoAlignment{
            position: fixed;
            bottom: 10px;
        }
        .icnoLeft{
            position:relative;
            left: 0 !important;
        }
        .icnoRight{
            position:relative;
            left: 169px;    
        }
        .title-setting-fontsize .ivu-select-selected-value{
            font-size: 10px !important;
        }
        .twoInputWidth .ivu-icon{
            cursor: pointer;
        }
        .basicSettingTop .ivu-input{
            padding-right: 32px;
        }
       #treeDiv .ivu-card-body{
          padding: 0 0 16px 0 !important;
       }
       #treeDiv .ivu-tabs-mini .ivu-tabs-tab{
           font-size: 14px;
       }
       #treeDiv .hideTabHead .ivu-tabs-nav-container{
           display: none;
       }
       .help-color{
           color:#000000;
           font-size: 10px;
       }
       .basic .layout-content{
           margin: 10px 0 10px 10px;
       }
       .help-margin{
           margin-right: 13px;
       }
       /*增强弹框样式*/
       .jmreport-enhance .ivu-collapse-content{
            padding: 0 5px;
       }
       .jmreport-enhance .ivu-collapse-content-box{
          padding-top: 5px;
          padding-bottom: 5px;
       }
       .jmreport-enhance textarea{
           resize: none;
       } 
       .function-search{
           float: right;
           margin-right: 20px;
           width: 200px;
       }
       .expression p{
           height: 25px;
       } 
       .expression .ivu-modal-header{
           cursor: pointer !important;
       }
       .interpretation p{
           height: 32px;
       }

       /* 左侧工具栏滚动条样式 */
       .jm-left-pane-content::-webkit-scrollbar {
           width: 6px;
       }
        /* 左侧工具栏滚动条样式 */
        .jm-left-pane-content::-webkit-scrollbar-thumb {
            background-color: #d9d9d9;
        }

       /*填报设置*/
       #handlerTree {
           margin-left: 25px
       }

      .jm-rp-left-container .left-header{
          display: flex;
          width: 100%;
          height: 50px;
          align-items: center;
          .designer-name{
              display: block;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              margin-left: 5px;
              font-size: 16px !important;
              max-width: 195px;
              padding: 0 4px;
          }
          .underlined{
              margin-top: 4px;
              border-bottom-style: dashed;
              border-width: 1px;
              border-spacing: 2px;
              border-color: #9e9e9e;
          }
          p{
              font-size: 10px !important;
              color: red;
              margin-top: 4px;
              margin-left: 4px;
          }
      }
        #treeDiv .ivu-menu-submenu-title{
            padding: 14px 0 14px 24px;
            width: 100%;
        }
        #treeDiv .ivu-menu-submenu-title-icon{
            right: 0;
        }
        .data-source-add{
            background: #a8a8fa;
            text-align: center;
            border-radius: 100%;
            cursor: pointer;
            height: 16px;
            width: 16px;
            display: block;
            position: relative;
            left: 81px;
            top: 3px;
            color: white; 
        }
        #dataTree .ivu-tree ul li ul{
            padding:  0 0 0 6px;
        }
        #treeDiv .datasource-search{
            width: 225px;
            margin-left: 22px;
        }
        .main-sub-menu .ivu-table:before{
            background-color: unset;
        }

        /*主子报表高度*/
        .primary-sub-report-table table td{
            height: 36px;
        }
        /*主子表滚动条样式*/
        .primary-sub-report-table::-webkit-scrollbar {
            width: 6px;
        }
        /* 主子表滚动条样式 */
        .primary-sub-report-table::-webkit-scrollbar-thumb {
            background-color: #d9d9d9;
        }
        .font-size-13{
            font-size: 13px;
        }
        .color-black{
            color: black;
        }
        /*数据源设置标题去掉选中颜色并往上移动*/
        .jm-rp-left-container .data-source .ivu-menu-submenu-title{
            margin-top: -16px;
            color: #000000 !important;
        }
    </style>
<body onload="load()" class="jm-noScroll">
<div id="app" v-cloak>
    <Spin size="large" fix v-if="createLoading" class="zindex-top">
        <Icon type="ios-loading" size=24></Icon>
        <div>Loading</div>
    </Spin>
<#include "./modal.ftl">
    <div class="layout">
        <div class="jm-rp-left-container">
            <div id="treeDiv">
                <div class="left-header">
                  <div id="jm-left-header-title" style="cursor: pointer;display: flex">
                    <Tooltip :transfer="true" content="主页">
                      <a :href="customLogo.domainUrl||'http://www.jimureport.com/'" target="_blank">
                        <Icon type="md-home" size="22" style="margin-left: 10px;color: #757575 !important;margin-top: 4px"></Icon>
                      </a>
                    </Tooltip>
                    <div class="designer-name underlined" :title="designerObj.name" @click="handleDesignerNameClick">{{designerObj.name || '未命名的报表' }}</div>
                  </div>
                </div>
                <!-- 数据源设置 -->
                <j-data-source-setting v-if="dataSourceSettingShow"  ref="dataSource" @saveback="saveDbBack" @cancelback="cancelback"></j-data-source-setting>
                <!-- javabean设置 -->
                <j-javabean-setting v-if="dataSourceSettingShow" ref="javabean" @saveback="saveDbBack" @close="javabeanClose"></j-javabean-setting>
                <#-- update-begin---author:chenrui ---date:20240911  for：[TV360X-2367]【积木报表】填报界面样式问题---------- -->
                <card style="width: 246px;" v-show="dataShow" :style="{'height':windowHeight+'px'}">
                <#-- update-end---author:chenrui ---date:20240911  for：[TV360X-2367]【积木报表】填报界面样式问题---------- -->
                    <template>
                        <Tabs size="small" v-model="leftTabName" :class="{hideTabHead:designerObj.submitForm!==1}">
                            <!-- 查询配置  -->
                            <tab-pane  label="查询" name="querySetting" :class="'little-input'"  class="basic">
                                <div id="dataDiv" class="jm-left-pane-content" :style="{'overflowY':'auto', 'height':(windowHeight-53)+'px', 'width':'100%'}">
                                    <template>
                                      <i-menu :open-names="dataSourceOpenKey" theme="light" style="margin-left: -25px;z-index: auto;width: auto !important;padding-left: 10px;" :class="menuitemClasses">
                                          <Submenu name="dataSetting" class="data-source">
                                            <template slot="title">
                                              <span class="font-size-13">
                                                  <img src="${base}${customPrePath}/jmreport/desreport_/images/data-source.png" style="width: 14px;position: relative;top: 2px;">
                                                  数据集管理
                                              </span>
<#--                                              <Tooltip :transfer="true" content="数据源文档" placement="top">-->
<#--                                                <a @click.stop="" class="help-color" href="https://help.jeecg.com/jimureport/base/dataSet.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 4px;"/></a>-->
<#--                                              </Tooltip>-->
                                              <Dropdown @on-click="onMenuSelect" placement="bottom-start" :transfer="true">
                                                <a href="javascript:void(0)" @click.stop="">
                                                  <span class="data-source-add">
                                                      <Icon type="md-add" style="margin-right: 0px;font-size: 12px;position: relative;top: -4px"/>
                                                  </span>
                                                </a>
                                                <Dropdown-menu slot="list">
                                                  <Dropdown-item name="sqlInfo" class="rightFontSize">SQL数据集</Dropdown-item>
                                                  <Dropdown-item name="apiInfo" class="rightFontSize">API数据集</Dropdown-item>
                                                  <Dropdown-item name="javabean" class="rightFontSize">JavaBean数据集</Dropdown-item>
                                                  <Dropdown-item name="jsonInfo" class="rightFontSize">JSON数据集</Dropdown-item>
                                                  <Dropdown-item name="filesDataSet" class="rightFontSize">多文件数据集</Dropdown-item>
                                                  <Dropdown-item name="singleFilesDataSet" class="rightFontSize">单文件数据集</Dropdown-item>
                                                  <Dropdown-item name="sharedSource" class="rightFontSize">共享数据集</Dropdown-item>
                                                </Dropdown-menu>
                                              </Dropdown>
                                            </template>
                                            <div>
                                              <i-input class="datasource-search" size="small" v-model="sourceSearchText" clearable placeholder="搜索字段" @on-change="searchDataSourceField"></i-input>
                                            </div>
                                            <div id="dataTree">
                                              <template v-for="(item,index) in treeData">
                                                  <Tree :data="item" @on-toggle-expand="onTreeToggleExpand" @on-select-change="changeTree($event,item)" ></Tree>
                                              </template>
                                            </div>
                                          </Submenu>
                                        <j-data-dictionary ref="dataDictionary"></j-data-dictionary>
                                        </i-menu>
                                    </template>
                                </div>
                            </tab-pane>
                            <!-- 填报配置  -->
                            <tab-pane v-if="designerObj.submitForm===1" label="填报" name="submitSetting" :class="'little-input'"  class="submit-setting">
                                <div class="jm-left-pane-content" :style="{'overflowY':'auto', 'height':(windowHeight-53)+'px'}">
                                    <#-- update-begin---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报---------- -->
                                    <!-- 在线填报设置 -->
                                    <j-submit-setting v-if="submitSettingShow" ref="submitSetting" @save="onSubmitSettingSave" @close="onSubmitSettingClose" :settings="submitSetting" :had-main="hadMainHandler" ></j-submit-setting>
                                    <i-menu :open-names="submitMenuCheck" theme="light" style="margin-left: -25px;z-index: auto;width: auto !important;padding-left: 10px;" :class="menuitemClasses">
                                        <Submenu name="comp">
                                            <template slot="title">
                                                <span class="rightFontSize">填报组件</span>
<#--                                                <Tooltip :transfer="true" content="填报组件文档" placement="top">-->
<#--                                                    <a @click.stop="" class="help-color" href="https://help.jeecg.com/jimureport/submit/formComps.html" target="_blank"  style="margin-right: 11px;"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 4px;"/></a>-->
<#--                                                </Tooltip>-->
                                            </template>
                                            <div style="margin-left:25px"><div id="design-componentPanel-area"></div></div>
                                        </Submenu>
                                        <Submenu name="handlers">
                                            <template slot="title">
                                                <span class="rightFontSize">填报数据源设置</span>
<#--                                                <Tooltip :transfer="true" content="填报数据源文档" placement="top">-->
<#--                                                    <a @click.stop="" class="help-color" href="https://help.jeecg.com/jimureport/submit/handler.html" target="_blank"  style="margin-right: 11px;"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 4px;"/></a>-->
<#--                                                </Tooltip>-->
                                                <Dropdown @on-click="onSubmitHandlerSelect" placement="bottom-start" :transfer="true">
                                                    <span class="data-source-add" style="left: 60px;">
                                                        <Icon type="md-add" style="position:relative;left:1px;bottom:3px;"/>
                                                    </span>
                                                    <Dropdown-menu slot="list">
                                                        <Dropdown-item name="sql" class="rightFontSize">SQL处理器</Dropdown-item>
                                                        <Dropdown-item name="java" class="rightFontSize">Java处理器</Dropdown-item>
                                                        <Dropdown-item name="api" class="rightFontSize">Api处理器</Dropdown-item>
                                                    </Dropdown-menu>
                                                </Dropdown>
                                            </template>
                                            <div id="handlerTree">
                                                <Tree :data="handlerTreeData" @on-toggle-expand="onTreeToggleExpand" @on-select-change="changeSubmitHandlerTree" ></Tree>
                                            </div>
                                        </Submenu>
                                    </i-menu>
                                </div>
                            </tab-pane>
                        </Tabs>
                    </template>
                </card>
                <i-menu id="jm-left-main-sub-menu" class="main-sub-menu" theme="light" style="margin-left: -25px;z-index: auto;width:269px;padding-left: 10px;" @on-open-change="mainSubOpenChange">
                  <!--参数设置-->
                  <Submenu name="primarySubReportSetting">
                    <template slot="title">
                        <span class="font-size-13 color-black" style="display: flex">
                          <img src="${base}${customPrePath}/jmreport/desreport_/images/main-sub-link.png" style="width: 14px;position: relative">
                          <span style="margin-left: 1px;position: relative;top: 4px">主子设置</span>  
                          <Tooltip :transfer="true" content="主子报表文档" placement="top" style="position: relative;top: 3px">
                              <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/datareport/masterReport.html" target="_blank"><Icon size="16" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                          </Tooltip>
                          <span class="data-source-add" style="left: 86px;text-align: center" @click.stop="primarySubreportClick">
                              <Icon type="md-add" style="margin-right: 0;font-size: 12px;position: relative;top: -3px" />
                          </span>
                        </span>
                    </template>
                    <div style="margin-left: 18px">
                      <i-table class="primary-sub-report-table" style="margin-top: 10px;max-height: 150px;overflow-y: auto" class="rightFontSize" :columns="primarySubreport.columns" :data="primarySubreport.data"></i-table>
                    </div>
                    <j-primary-sub-report ref="primarySubreportModal" @mainsubreport="mainsubreport"></j-primary-sub-report>
                  </Submenu>
                </i-menu>
                <div id="launchedCloseIcon" class="icnoAlignment"  style="display: flex;align-items: center">
                  <span v-if="dataShow" style="display: flex;cursor: pointer;align-items: center;margin-left: 10px">
                    <Icon style="position: relative;font-size: 14px;" class="ivu-icon ivu-icon-md-bookmarks"></Icon>
                    <span @click="createDictClick" style="color: #000000;font-size: 13px">数据字典</span>
<#--                    <Tooltip :transfer="true" content="字典文档" placement="top-start" class="jimu-tooltip">-->
<#--                        <a class="jimu-table-tip help-color" href="https://help.jeecg.com/jimureport/base/dictionary.html" target="_blank"  style="margin-right: 30px;"><Icon size="16" type="ios-help-circle-outline" style="margin-top: 4px;"/></a>-->
<#--                    </Tooltip>-->
                  </span>
                  <span style="display: flex;cursor: pointer;position: relative;left: 65px;align-items: center" @click="toggleLeft">
                    <span style="color: #000000;font-size: 13px;" v-if="dataShow">收起</span> <Icon type="md-arrow-dropleft" size="24"/>
                  </span>
                </div>
            </div>
        </div>

        <div :class="centerDivClass">
            <div id="tableDiv">
                <Card>
                    <div class="layout-content" style="overflow: auto">
                        <!-- jm-sheet-wrapper 这个id如果一定要改,请同步修改jmSheet.js中的相关内容 -->
                        <div id="jm-sheet-wrapper" style="overflow:auto"></div>
                    </div>
                </Card>
            </div>
        </div>
        <div class="jm-rp-right-container">
            <div id="propsDiv">
                <span slot="title" @click="toggleRight">
                    <span style="color: #000000;font-size: 12px;position: relative;top: 4px;float: right;right:225px" v-if="propsContentShow">收起</span><Icon type="md-arrow-dropright" size="24"/>
                </span>
                <#-- update-begin---author:chenrui ---date:20240911  for：[TV360X-2367]【积木报表】填报界面样式问题---------- -->
                <card style="width: 275px;height: 977px" v-show="propsContentShow" class="rightPadding">
                <#-- update-end---author:chenrui ---date:20240911  for：[TV360X-2367]【积木报表】填报界面样式问题---------- -->
                    <Tabs size="small" v-model="rightTabName" >

                        <!-- 报表设置  -->
                        <tab-pane label="报表" name="name1" :class="'little-input'"  class="basic">
                            <div id="propsContentDiv" class="layout-content jm-setting-container" :style="{height: settingsHeight+'px'}">
                                <div class="dataSourceForm">

                                  <#-- update-begin---author:chenrui ---date:20240315  for：[QQYUN-8287]优化分组部分页面逻辑---------- -->
<#--                                  <Divider size="small"></Divider>-->
                                  <i-menu :open-names="['backgroundSetting','printBackgroundSetting','otherSetting','dataDiltering']" theme="light" width="100%" :class="menuitemClasses">
                                      <Submenu name="backgroundSetting">
                                          <template slot="title">
                                            <span class="rightFontSize">背景图设置</span>
                                          </template>
                                          <div :class="backgroundSettings.path?'excel-backgroud-st':''">
                                              <span style="display:inline-block;margin: 5px 0" class="rightFontSize">图片：</span>
                                              <Upload
                                                      ref="upload"
                                                      :headers = "uploadHeaders"
                                                      :show-upload-list="false"
                                                      :default-file-list="backgroundImg"
                                                      :on-success="backgroundImgUploadSuccess"
                                                      :on-exceeded-size="(e)=>handleMaxSize(e,10)"
                                                      :format="['jpg','jpeg','png']"
                                                      accept=".jpg,.jpeg,.png"
                                                      :max-size="10240"
                                                      :action=" actionUrlPre + '/jmreport/upload' "
                                                      style="display: inline-block;width:58px;">
                                                  <div style="display: block" class="pictorial-icon-upload" v-if="backgroundSettings.path">
                                                      <img style="width: 196px;max-height: 100px;display: block;" :src="getBackgroundImg()"/>
                                                      <div class="cover" style="width: 196px">
                                                          <Icon type="ios-create-outline"/>
                                                      </div>
                                                  </div>
                                                  <i-button v-else style="margin-left:25px" type="primary" size="small">上传</i-button>
                                              </Upload>

                                              <div style="width:100%">
                                                  <div class="basicSettingTop">
                                                      <span style="padding: 6px 0" class="rightFontSize">宽度:</span>
                                                      <i-input class="bothTwoInputWidth" v-model="backgroundSettings.width" @on-blur="backgroundChange"></i-input>
                                                      <span style="padding: 6px 0" class="rightFontSize">高度:</span>
                                                      <i-input class="bothTwoInputWidth" v-model="backgroundSettings.height" @on-blur="backgroundChange"></i-input>
                                                  </div>
<#--                                                  <div class="basicSettingTop">-->
<#--                                                      <span style="padding: 6px 0">图片高度:</span>-->
<#--                                                      <i-input class="fourInputWidth" v-model="backgroundSettings.height" @on-blur="backgroundChange"></i-input>-->
<#--                                                  </div>-->
                                              </div>

                                              <div style="width:100%;" class="basicSettingTop">
                                                  <span style="padding: 6px 0" class="rightFontSize">重复设置:</span>
                                                  <i-select class="fourInputWidth" :transfer="true" v-model="backgroundSettings.repeat" style="width:99%" @on-change="backgroundChange">
                                                      <i-option class="rightFontSize" value="no-repeat">无重复</i-option>
                                                      <i-option class="rightFontSize" value="repeat-x">水平重复</i-option>
                                                      <i-option class="rightFontSize" value="repeat-y">垂直重复</i-option>
                                                      <i-option class="rightFontSize" value="repeat">双向重复</i-option>
                                                  </i-select>
                                              </div>

                                              <i-button v-if="backgroundSettings.path" style="width: 99%;margin:10px 0" size="small" long type="info" ghost @click="removeBackground">取消背景图</i-button>

                                          </div>
                                      </Submenu>
                                      <Divider size="small"></Divider>
                                      <Submenu name="printBackgroundSetting" v-if="designerObj.submitForm!==1">
                                          <template slot="title">
                                            <span class="rightFontSize">套打设置</span>
                                          </template>
                                          <div :class="printBackgroundSettings.url?'excel-backgroud-st':''">
                                              <span style="display:inline-block;margin: 5px 0" class="rightFontSize">图片：</span>
                                              <Upload
                                                      ref="upload"
                                                      :headers = "uploadHeaders"
                                                      :show-upload-list="false"
                                                      :default-file-list="printBackgroundImg"
                                                      :on-success="printBackgroundImgUploadSuccess"
                                                      :on-exceeded-size="(e)=>handleMaxSize(e,10)"
                                                      :format="['jpg','jpeg','png']"
                                                      accept=".jpg,.jpeg,.png"
                                                      :max-size="10240"
                                                      :action=" actionUrlPre + '/jmreport/upload' "
                                                      style="display: inline-block;width:58px;">
                                                  <div style="display: block" class="pictorial-icon-upload" v-if="printBackgroundSettings.url">
                                                      <img style="width: 196px;max-height: 100px;display: block;" :src="getPrintBackgroundImg()"/>
                                                      <div class="cover" style="width: 196px">
                                                          <Icon type="ios-create-outline"/>
                                                      </div>
                                                  </div>
                                                  <i-button v-else style="margin-left:25px" type="primary" size="small">上传</i-button>
                                              </Upload>
                                              <i-button v-if="printBackgroundSettings.url" style="width: 99%;margin:10px 0" size="small" long type="info" ghost @click="removePrintBackground">取消套打</i-button>
                                          </div>
                                      </Submenu>
                                      <Divider size="small" v-if="designerObj.submitForm!==1"></Divider>
                                      <Submenu name="dataDiltering">
                                          <template slot="title">
                                              <span style="display:inline-block;margin: 5px 0" class="rightFontSize">查询设置</span>
                                          </template>
                                          <template v-if="designerObj.submitForm!==1">
                                              <div style="line-height: 8px;">
                                                  <div>
                                                      <i-form :model="querySetting" label-colon :label-width="90"  class="dataSourceForm">
                                                          <div class="rightFontSize" style="display: flex">
                                                              <span style="width: 60px;display: block;line-height: 14px;">默认查询</span>
                                                              <i-switch v-model="querySetting.izDefaultQuery" class="rightFontSize" style="margin-left: 6px;" size="small"></i-switch>
                                                          </div>
                                                          <div class="rightFontSize" style="margin-top: 10px;display: flex">
                                                              <span style="width: 60px;display: block;line-height: 14px;">展开查询栏</span>
                                                              <i-switch v-model="querySetting.izOpenQueryBar" class="rightFontSize" style="margin-left: 6px;" size="small"></i-switch>
                                                          </div>
                                                      </i-form>
                                                  </div>
                                              </div>
                                          </template>
                                          <#-- update-begin---author:chenrui ---date:20241012  for：[TV360X-2437]【积木-填报】编辑页面 根据条件查询数据 修改后，保存数据---------- -->
                                          <template v-if="designerObj.submitForm===1">
                                              <div class="rightFontSize" style="margin-top: 10px;padding-left:2px">
                                                  <span>填报查询:</span>
                                                  <i-switch size="small" style="margin-left: 10px;" v-model="queryFormSetting.useQueryForm" />
                                              </div>
                                              <div style="width:100%;" class="basicSettingTop" v-if="queryFormSetting.useQueryForm">
                                                  <span style="padding: 6px 0" class="rightFontSize">数据集:</span>
                                                  <i-select class="threeInputWidth" :transfer="true" v-model="queryFormSetting.dbKey" style="width:99%" @on-change="onQueryFormDbChange()">
                                                      <i-option class="rightFontSize" v-for="(item,index) in copyTreeData" :value="item[0].code">
                                                          {{item[0].title}}
                                                      </i-option>
                                                  </i-select>
                                              </div>
                                              <div style="width:100%;" class="basicSettingTop" v-if="queryFormSetting.useQueryForm">
                                                  <span style="padding: 6px 0" class="rightFontSize">主键字段:</span>
                                                  <i-select class="fourInputWidth" :transfer="true" v-model="queryFormSetting.idField" style="width:99%">
                                                      <i-option class="rightFontSize" v-for="(item,index) in queryFormFields" :value="item.title">
                                                          {{item.fieldText}}
                                                      </i-option>
                                                  </i-select>
                                              </div>
                                              <div style="line-height: 8px;" v-if="queryFormSetting.useQueryForm">
                                                  <div>
                                                      <i-form :model="querySetting" label-colon :label-width="90"  class="dataSourceForm">
                                                          <div class="rightFontSize" style="margin-top: 10px;display: flex">
                                                              <span style="width: 60px;display: block;line-height: 14px;">展开查询栏</span>
                                                              <i-switch v-model="querySetting.izOpenQueryBar" class="rightFontSize" style="margin-left: 6px;" size="small"></i-switch>
                                                          </div>
                                                      </i-form>
                                                  </div>
                                              </div>
                                          </template>
                                          <#-- update-end---author:chenrui ---date:20241012  for：[TV360X-2437]【积木-填报】编辑页面 根据条件查询数据 修改后，保存数据---------- -->
                                      </Submenu>
                                    <Divider size="small"></Divider>
                                    <Submenu name="otherSetting">
                                        <template slot="title">
                                            <span class="rightFontSize">其他设置
                                                <Tooltip :transfer="true" content="数据格式化文档" placement="left" class="jimu-tooltip">
                                                    <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/base/dataFormat.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                                </Tooltip>
                                            </span>
                                        </template>
                                        <div style="width:100%;" class="basicSettingTop">
                                            <span style="padding: 6px 0" class="rightFontSize">表格边框:</span>
                                            <i-switch size="small" style="margin-left: 10px;" v-model="gridLine" @on-change="gridLineChange"/>
                                        </div>
                                        <#-- update-begin---author:chenrui ---date:20240313  for：[QQYUN-8287]【分组新实现】采用pandas实现数据分组功能对接---------- -->
                                        <div v-if="designerObj.submitForm!==1" class="basicSettingTop rightFontSize" style="padding-left:2px">
                                        <span>Python引擎</span>
                                        <i-switch size="small" style="margin-left: 10px;" v-model="pyGroupEngine" />
                                        </div>
                                        <#-- update-end---author:chenrui ---date:20240313  for：[QQYUN-8287]【分组新实现】采用pandas实现数据分组功能对接---------- -->
                                        <div class="rightFontSize" style="margin-top: 5px;padding:0 5px">
                                          <i-button @click="showEnhanceConfig" icon="md-code-working" size="small" long type="info" ghost>增强配置</i-button>
                                        </div>
                                        <#-- update-end---author:chenrui ---date:20240313  for：[QQYUN-8287]【分组新实现】采用pandas实现数据分组功能对接---------- -->
                                        <div class="rightFontSize" style="margin-top: 5px;padding:0 5px">
                                            <i-button @click="exportReportConfig" icon="ios-download-outline" size="small" long type="info" ghost>导出报表配置</i-button>
                                        </div>
                                    </Submenu>
                                    <Divider size="small"></Divider>
                                  </i-menu>
                                </div>
                                <#-- update-end---author:chenrui ---date:20240315  for：[QQYUN-8287]优化分组部分页面逻辑---------- -->
                            </div>
                        </tab-pane>

                        <#-- 单元格设置  -->
                        <tab-pane  v-if="designerObj.submitForm!==1" style="visibility: visible" label="单元格" name="name8" :class="'little-input'" class="basic" >
                            <div id="cellSettingDiv" class="layout-content jm-setting-container"  :style="{height: settingsHeight+'px', overflowY: 'auto'}">
                                <i-menu :open-names="['cellBasicSetting']" theme="light" width="100%" :class="menuitemClasses">
                                    <#-- 基础设置 -->
                                    <Submenu name="cellBasicSetting">
                                        <template slot="title">
                                            <span class="rightFontSize">基础设置
                                                <Tooltip :transfer="true" content="数据格式化文档" placement="left" class="jimu-tooltip">
                                                    <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/base/dataFormat.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                                </Tooltip>
                                            </span>
                                        </template>
                                        <div class="rightFontSize">
                                            <span >坐标</span>
                                            <i-input class="twoInputWidth" disabled v-model="excel.coordinate"></i-input>
                                        </div>
                                        <div class="basicSettingTop rightFontSize">
                                            <span >宽度</span>
                                            <i-input title="输入完值回车生效!" v-model="excel.width" @keyup.enter.native="handleChangeCellWidth" @on-blur="handleChangeCellWidth"  class="bothTwoInputWidth" style="margin-right:8px;" :disabled="excel.isMergeCell"></i-input>
                                            <span >高度</span>
                                            <i-input title="输入完值回车生效!" v-model="excel.height" @on-blur="handleChangeCellHeight" @keyup.enter.native="handleChangeCellHeight" class="bothTwoInputWidth" :disabled="excel.isMergeCell"></i-input>
                                        </div>
                                        <div class="basicSettingTop rightFontSize">
                                            <span>值</span>
                                            <i-input @on-click="enlargeInputClick" icon="md-contract" style="margin-left: 16px;" v-model="excel.excelValue" @keyup.enter.native="submitValue" @on-blur="submitValue" class="twoInputWidth"></i-input>
                                        </div>
                                        <div class="basicSettingTop">
                                            <span class="rightFontSize">类型</span>
                                            <#--                                    <p @click="customExpression">自定义表单式</p>-->
                                            <i-select :transfer="true" class="twoInputWidth" v-model="excel.type" @on-change="onChangeCellDisplay" @on-select="onSelectCellDisplay">
                                                <i-option value="normal" key="1" class="rightFontSize">文本</i-option>
                                                <i-option value="number" key="0" class="rightFontSize">数值</i-option>
                                                <i-option value="img" key="2" class="rightFontSize">图片</i-option>
                                                <!-- update-begin-author:chenrui -date:20240301  for：[QQYUN-8282]积木报表显示base64格式图片- -->
                                                <i-option value="base64Img" key="6" class="rightFontSize">Base64图片</i-option>
                                                <!-- update-end-author:chenrui -date:20240301  for：[QQYUN-8282]积木报表显示base64格式图片- -->
                                                <i-option value="barcode" class="rightFontSize">条形码</i-option>
                                                <i-option value="qrcode" class="rightFontSize">二维码</i-option>
                                                <i-option value="richText" class="rightFontSize">富文本</i-option>
                                            </i-select>
                                        </div>
                                        <!-- update-begin-author:chenrui -date:20240301  for：[QQYUN-8282]积木报表显示base64格式图片- -->
                                        <div class="basicSettingTop rightFontSize" v-if="excel.type == 'img' || excel.type == 'base64Img'">
                                            <!-- update-end-author:chenrui -date:20240301  for：[QQYUN-8282]积木报表显示base64格式图片- -->
                                            <span>尺寸</span>
                                            <#-- update-begin---author:chenrui ---date:20241009  for：[TV360X-2729]下拉遮挡---------- -->
                                            <i-select :transfer="true" class="twoInputWidth" v-model="excel.imgSize" @on-change="onChangeCellImgSize">
                                            <#-- update-end---author:chenrui ---date:20241009  for：[TV360X-2729]下拉遮挡---------- -->
                                                <i-option value="0" key="0" class="rightFontSize">完全覆盖(cover)</i-option>
                                                <i-option value="1" key="1" class="rightFontSize">适应内容(contain)</i-option>
                                                <i-option value="2" key="2" class="rightFontSize">宽度100%</i-option>
                                                <i-option value="3" key="3" class="rightFontSize">高度100%</i-option>
                                                <i-option value="4" key="4" class="rightFontSize">居中显示</i-option>
                                                <i-option value="5" key="5" class="rightFontSize">拉伸(100% 100%)</i-option>
                                            </i-select>
                                        </div>
                                    </Submenu>
                                    <Divider size="small"></Divider>
                                    <#-- 补充空白行-->
                                    <Submenu name="blankRowSetting">
                                        <template slot="title">
                                            <span class="rightFontSize">补充空白行
                                              <Tooltip :transfer="true" content="补充空白行文档" placement="left" class="jimu-tooltip">
                                                  <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/base/completeLines.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                              </Tooltip>
                                            </span>
                                        </template>
                                        <div>
                                            <div class="rightFontSize" style="padding-left:2px">
                                                <Checkbox class="rightFontSize"  v-model="excel.completeBlankStatus" @on-change="onChangeCompleteBlankStatus">启用</Checkbox>
                                            </div>
                                            <div class="rightFontSize" style="margin-top:12px">
                                                <span>数据行倍数：</span>
                                                <i-input type="number" v-model="excel.completeBlankRow" @on-change="onChangeCompleteBlankRow" style="width:80px" class="rightFontSize"></i-input>
                                            </div>
                                        </div>
                                    </Submenu>

                                    <Divider size="small"></Divider>

                                    <div v-if="excel.hasGroup">
                                        <Submenu name="groupSetting">
                                            <template slot="title">
                                            <span class="rightFontSize">分组设置
                                               <Tooltip :transfer="true" content="分组设置文档" placement="left" class="jimu-tooltip">
                                                  <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/datareport/group.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                              </Tooltip>
                                            </span>
                                            </template>
                                            <div>
                                                <div class="rightFontSize" v-if="excel.advanced!=='dynamic'">
                                                    <span>数据设置</span>
                                                    <i-select ref="excelPolyWay" :transfer="true"  :model.sync="excel.polyWay" v-model="excel.polyWay" @on-change="selectPolyList" class="fourInputWidth" :disabled="wayDisabled">
                                                        <i-option class="rightFontSize" v-for="item in polyWayList" :value="item.value">{{ item.label }}</i-option>
                                                    </i-select>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" v-if="excel.polyWay=='group'">
                                                    <span>扩展方向</span>
                                                    <i-select :model.sync="excel.direction" :transfer="true"  v-model="excel.direction" @on-change="selectDirectionList" class="fourInputWidth">
                                                        <i-option class="rightFontSize" v-for="item in directionList" :value="item.value">{{ item.label }}</i-option>
                                                    </i-select>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" v-if="excel.polyWay=='group'">
                                                    <span>排序方式</span>
                                                    <i-select :transfer="true" :model.sync="excel.sort" :transfer="true"  v-model="excel.sort" @on-change="selectSortList" class="fourInputWidth">
                                                        <i-option class="rightFontSize" v-for="item in sortType" :value="item.value">{{ item.label }}</i-option>
                                                    </i-select>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" v-if="excel.polyWay=='group' || excel.excelValue.indexOf('customGroup')!=-1">
                                                    <span>自定义文本排序</span>
                                                    <i-input v-model="excel.textOrders" :autosize="true" type="textarea" @on-change="selectTextOrders" placeholder="文本以|分割，示例：1月|2月|3月"></i-input>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" v-if="excel.polyWay!=='group'">
                                                    <span>横向分组字段</span>
                                                    <i-switch size="small" style="margin-left: 10px;" @on-change="selectAdvancedList" v-model="rightGroupField"></i-switch>
                                                </div>
                                            </div>
                                            <!--分组小计设置-->
                                            <Divider orientation="left" plain="true" dashed v-if="(excel.subtotal=='-1' || excel.polyWay=='group') && excel.direction!=='right'">
                                                分组小计设置
                                                <Tooltip :transfer="true" content="分组小计文档" placement="left" class="jimu-tooltip">
                                                    <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/group/verticalSubtotal.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                                </Tooltip>
                                            </Divider>
                                            <#-- update-begin---author:chenrui ---date:20240418  for：[QQYUN-8992]合计文字不支持自定义---------- -->
                                            <template  v-if="excel.funcname=='-1' && excel.polyWay=='group' && excel.direction!=='right'">
                                                <div class="rightFontSize" >
                                                    <span>分组依据</span>
                                                    <i-select ref="excelSubtotal" :transfer="true"  v-model="excel.subtotal" @on-change="selectSubtotal" class="fourInputWidth">
                                                        <i-option class="rightFontSize" v-for="item in subtotalList" :value="item.value">{{ item.label }}</i-option>
                                                    </i-select>
                                                </div>
                                                <div class="rightFontSize basicSettingTop"  v-if="excel.subtotal === 'groupField'">
                                                    <span>小计文本</span>
                                                    <i-input class="rightFontSize fourInputWidth" v-model="excel.subtotalText" @on-blur="updateSubtotalText"></i-input>
                                                </div>
                                            </template>
                                            <#-- update-end---author:chenrui ---date:20240418  for：[QQYUN-8992]合计文字不支持自定义---------- -->
                                            <div :class="['rightFontSize',{'basicSettingTop':excel.subtotal=='-1'&& excel.funcname=='-1'}]" v-if="excel.subtotal=='-1' && excel.polyWay!=='group'" >
                                                <span>聚合方式</span>
                                                <i-select ref="excelAggregate" :transfer="true"  v-model="excel.funcname"   @on-change="selectAggregate" class="fourInputWidth">
                                                    <i-option class="rightFontSize" v-for="item in aggregateList" :value="item.value">{{ item.label }}</i-option>
                                                </i-select>
                                            </div>
                                        </Submenu>
                                        <Divider size="small"></Divider>
                                    </div>


                                    <Submenu name="hyperlinksSetting">
                                        <template slot="title">
                                          <span class="rightFontSize">超链接设置
                                              <Tooltip :transfer="true" content="超链接文档" placement="left" class="jimu-tooltip">
                                                  <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/datareport/linkage.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                              </Tooltip>
                                          </span>
                                        </template>
                                        <span class="rightFontSize">添加链接</span>
                                        <Dropdown @on-click="onHyperlinksClick" placement="bottom-start" :transfer="true">
                                            <a href="javascript:void(0)">
                                                <Icon type="md-add" style="margin-left: 20px"/>
                                            </a>
                                            <Dropdown-menu slot="list">
                                                <Dropdown-item name="2" class="rightFontSize">图表联动</Dropdown-item>
                                                <Dropdown-item name="0" class="rightFontSize">报表钻取</Dropdown-item>
                                                <Dropdown-item name="1" class="rightFontSize">网络报表</Dropdown-item>
                                            </Dropdown-menu>
                                        </Dropdown>

                                        <i-table style="margin-top: 10px" class="rightFontSize" :columns="hyperlinks.columns" :data="hyperlinks.data"></i-table>
                                        <j-hyperlinks-setting ref="hyperlinksModel"  :excel="linkExcel" @lingcallback="lingCallBack"></j-hyperlinks-setting>

                                        <j-chart-linkage ref="chartLinkage" @ok="chartLinkageConfigSuccess"></j-chart-linkage>

                                        <j-cell-linkage ref="cellLinkage" @ok="cellLinkageConfigSuccess"></j-cell-linkage>

                                    </Submenu>
                                    <Divider size="small"></Divider>

                                    <#--是否参与计算-->
                                    <Submenu name="calculationRules">
                                        <template slot="title">
                                        <span class="rightFontSize">是否参与计算
                                            <Tooltip :transfer="true" content="单元格计算规则文档" placement="left" class="jimu-tooltip">
                                                <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/function/cellCalculation.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                            </Tooltip>
                                        </span>
                                        </template>
                                        <div class="basicSettingTop rightFontSize">
                                            <div style="display: flex;margin-top: 4px;margin-bottom: 2px">
                                                <Checkbox class="rightFontSize" v-model="excel.filterNegative" @on-change="(value)=>onChangeFunSetting('filterNegative',value)">
                                                    负数不参与
                                                </Checkbox>
                                                <Checkbox style="margin-left: 5px" class="rightFontSize" v-model="excel.filterEmptyValue" @on-change="(value)=>onChangeFunSetting('filterEmptyValue',value)">
                                                    空值不参与
                                                </Checkbox>
                                            </div>
                                            <Checkbox class="rightFontSize" v-model="excel.noCalculate" @on-change="(value)=>onChangeFunSetting('noCalculate',value)">
                                                不参与
                                            </Checkbox>
                                        </div>
                                    </Submenu>
                                    <Divider size="small"></Divider>
                                    <#-- 排序配置 -->
                                    <template v-if="excel.canSetCustomSort">
                                        <Submenu name="otherSetting" >
                                            <template slot="title">
                                                <span class="rightFontSize">排序配置
                                                    <Tooltip :transfer="true" content="排序配置文档" placement="left" class="jimu-tooltip">
                                                        <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/base/customTableTitleSort.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                                    </Tooltip>
                                                </span>
                                            </template>
                                            <div class="basicSettingTop rightFontSize" >
                                                <span>自定义排序</span>
                                                <i-switch  size="small" style="margin-left: 10px;" v-model="excel.customTableTitleSorts.enabled" @on-change="handleCustomSortEnable"/>
                                            </div>
                                            <template v-if="excel.customTableTitleSorts.enabled == true">
                                                <div class="basicSettingTop rightFontSize" >
                                                    <span>数据集</span>
                                                    <i-select :transfer="true"  v-model="excel.customTableTitleSorts.dbCode" @on-change="handleSortDbCodeChange" style="width: 168px;margin-left: 12px;" >
                                                        <i-option v-for="item in dataSetList" :value="item.code" :label="item.title">
                                                            <span>{{item.code}}</span>
                                                            <span style="float:right;color:#ccc">{{item.title}}</span>
                                                        </i-option>
                                                    </i-select>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" >
                                                    <span>排序字段</span>
                                                    <i-select :transfer="true"  v-model="excel.customTableTitleSorts.field" style="width: 168px;" @on-change="updateXsCustomSort">
                                                        <i-option v-for="item in sortFieldOptions" :value="item.fieldText" :label="item.title">
                                                            <span>{{item.fieldText}}</span>
                                                            <span style="float:right;color:#ccc">{{item.title}}</span>
                                                        </i-option>
                                                    </i-select>
                                                </div>
                                                <div class="basicSettingTop rightFontSize" >
                                                    <span>默认排序</span>
                                                    <i-select :transfer="true"  v-model="excel.customTableTitleSorts.order" style="width: 168px;"  @on-change="updateXsCustomSort">
                                                        <i-option label="默认" value="default"></i-option>
                                                        <i-option label="正序" value="asc"></i-option>
                                                        <i-option label="倒序" value="desc"></i-option>
                                                    </i-select>
                                                </div>
                                            </template>
                                        </Submenu>
                                        <Divider size="small"></Divider>
                                    </template>

                                    <#-- 其他设置 -->
                                    <Submenu name="otherSetting">
                                        <template slot="title">
                                            <span class="rightFontSize">其他设置</span>
                                        </template>
                                        <div class="basicSettingTop rightFontSize">
                                            <span>小数位数</span>
                                            <i-input class="rightFontSize fourInputWidth" v-model="excel.decimalPlaces" @on-change="onChangeDecimalPlaces"></i-input>
                                        </div>
                                        <div class="basicSettingTop rightFontSize" >
                                            <span>跟随分组扩展
                                            <Tooltip :transfer="true" content="跟随分组扩展" placement="left" class="jimu-tooltip">
                                                <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/group/followExten.html" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                            </Tooltip>
                                            </span>
                                            <i-switch  size="small" style="margin-left: 10px;" :before-change="rightFollowExtenDisableSay" v-model="excel.rightFollowExten!=='default'" @on-change="settingRightFollowExten"/>
                                        </div>
                                        <div class="basicSettingTop rightFontSize" >
                                            <span>动态接口数据
                                            <Tooltip :transfer="true" content="动态接口数据" placement="left" class="jimu-tooltip">
                                                <a class="jimu-table-tip help-color help-margin" href="https://help.jeecg.com/jimureport/base/insertData.html#3%E5%8A%A8%E6%80%81%E6%8E%A5%E5%8F%A3%E6%95%B0%E6%8D%AE" target="_blank"><Icon size="14" type="ios-help-circle-outline" style="margin-top: 2px"/></a>
                                            </Tooltip>
                                            </span>
                                            <i-switch size="small" style="margin-left: 10px;" :before-change="dynamicDataTypeDisableSay" v-model="excel.dynamicDataType==='api'" @on-change="settingDynamicDataType"/>
                                        </div>
                                    </Submenu>
                                    <Divider size="small"></Divider>

                                    <#--图片偏移量设置-->
                                    <Submenu name="layerOffset" v-if="layerOffsetEnable">
                                        <template slot="title">
                                            <span class="rightFontSize">图片偏移量设置</span>
                                        </template>
                                        <div class="rightFontSize">
                                            <span>横向偏移(px)：</span>
                                            <i-input type="number" style="margin-left: 10px;width:90px !important;" v-model="layerOffsetX" @on-change="handleChangeLayerOffset" class="twoInputWidth"></i-input>
                                        </div>

                                        <div class="rightFontSize" style="margin-top:12px">
                                            <span>纵向偏移(px)：</span>
                                            <i-input type="number" style="margin-left: 10px;width:90px !important;" v-model="layerOffsetY" @on-change="handleChangeLayerOffset" class="twoInputWidth"></i-input>
                                        </div>
                                    </Submenu>
                                </i-menu>
                            </div>
                        </tab-pane>

                        <!-- 图表样式设置  -->
                        <tab-pane v-if="chartsflag && !backgroundSettingShow" label="样式" name="name2" :disabled="selectedChartType==='apiUrlType'" class="stylePadding">
                            <i-menu theme="light" width="auto" :style="{height: settingsHeight+'px', marginLeft: '-20px'}" :class="menuitemClasses" accordion>

                                <!-- 标题设置 -->
                                <j-title-setting v-if="titleSettings" @change="onSettingsChange" :settings="titleSettings"></j-title-setting>
                                <!-- 数据过滤 -->
                                <j-data-filtering v-if="dataFilter" @change="onDataFilterChange" :settings="dataFilterSettings"></j-data-filtering>
                                <!-- 柱体设置 -->
                                <j-bar-setting v-if="barSettings" @change="onSeriesChange" :settings="barSettings" :is-multi-chart="isMultiChart"></j-bar-setting>
                                <!-- 线体设置 -->
                                <j-line-setting v-if="lineSettings" @change="onSeriesChange" :settings="lineSettings" :is-multi-chart="isMultiChart"></j-line-setting>
                                <!-- 饼图设置-->
                                <j-pie-setting v-if="pieSettings" @change="onSeriesChange" :settings="pieSettings"></j-pie-setting>
                                <!-- 边距设置-->
                                <j-margin-setting v-if="marginSettings" @change="onSeriesChange" :settings="marginSettings"></j-margin-setting>
                                <!-- 中心点设置-->
                                <j-central-point-setting v-if="centralPointSettings" @change="onSeriesChange" :settings="centralPointSettings"></j-central-point-setting>
                                <!-- 漏斗设置-->
                                <j-funnel-setting v-if="funnelSettings" @change="onSeriesChange" :settings="funnelSettings"></j-funnel-setting>
                                <!-- 象形图设置 -->
                                <j-pictorial-setting v-if="pictorialSettings" @change="onPictorialChange" @upload-success="pictorialIconUploadSuccess" :settings="pictorialSettings"></j-pictorial-setting>
                                <!-- 地图设置 -->
                                <j-map-setting  ref="mapModal" v-if="mapGeoSettings" @change="onSettingsChange" :settings="mapGeoSettings"></j-map-setting>
                                <!-- 散点设置-->
                                <j-scatter-setting v-if="scatterSettings" @change="onSeriesChange" :settings="scatterSettings"></j-scatter-setting>
                                <!-- 雷达设置-->
                                <j-radar-setting v-if="radarSettings" @change="onSettingsChange" :settings="radarSettings"></j-radar-setting>
                                <!-- 仪表盘设置-->
                                <j-gauge-setting v-if="gaugeSettings" @change="onSeriesChange" :settings="gaugeSettings"></j-gauge-setting>
                                <!-- x轴设置-->
                                <j-xaxis-setting v-if="xAxisSettings" @change="onSettingsChange" :settings="xAxisSettings"></j-xaxis-setting>
                                <!-- y轴设置(settings支持数组)-->
                                <j-yaxis-setting v-if="yAxisSettings" @change="onSettingsChange" :settings="yAxisSettings"></j-yaxis-setting>
                                <!-- 数值设置-->
                                <j-series-setting v-if="seriesLabelSettings" @change="onSeriesChange" :settings="seriesLabelSettings"></j-series-setting>
                                <!-- 提示语设置-->
                                <j-tooltip-setting v-if="tooltipSettings" @change="onSettingsChange" :settings="tooltipSettings"></j-tooltip-setting>
                                <!-- 坐标轴边距设置-->
                                <j-grid-setting v-if="gridSettings" @change="onSettingsChange" :settings="gridSettings"></j-grid-setting>
                                <!-- 图例设置-->
                                <j-legend-setting v-if="legendSettings" @change="onSettingsChange" :settings="legendSettings"></j-legend-setting>
                                <!-- 自定义配色-->
                                <j-match-setting style="border-bottom: inset 1px;" v-if="graphSettings ||gaugeSettings ||funnelSettings || pieSettings || isMultiChart || selectedChartType.indexOf('multi')!=-1 || selectedChartType == 'radar.basic'" :chart-options="chartOptions"  :data-settings="dataSettings" ></j-match-setting>
                                <!-- 背景设置-->
                                <j-background-setting  @change="chartBackgroundChange" @upload-success="chartBackgroundUploadSuccess" @remove="removeChartBackground" :settings="chartBackground"></j-background-setting>
                                <!-- 柱形图系列类型设计-->
                                <#--<j-bar-series-setting  style="border-bottom: inset 1px;" :chart-options="chartOptions" :data-settings="dataSettings" v-if="selectedChartType == 'bar.multi' || selectedChartType == 'line.multi' "></j-bar-series-setting>-->
                            </i-menu>
                        </tab-pane>

                        <!-- 图表数据设置  -->
                        <tab-pane style="padding:10px 8px;" v-if="chartsflag && selectedChartType !== 'map.simple'" :label="dataLabel" name="name3" :class="'little-input'">
                            <div class="datastyle rightFontSize dataSourceForm">
                                <span>数据类型</span>
                                <i-select class="fourInputWidth" v-model="dataSettings.dataType" :disabled="selectedChartType==='apiUrlType'" @on-change="dataTypeChange">
                                    <i-option class="rightFontSize" value="sql">SQL数据集</i-option>
                                    <i-option class="rightFontSize" value="api">Api数据集</i-option>
                                    <i-option class="rightFontSize" value="json">JSON数据集</i-option>
                                    <i-option class="rightFontSize" value="javabean">JavaBean数据集</i-option>
                                </i-select>
                            </div>

                            <!-- api数据集e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg== -->
                            <div class="datastyle rightFontSize dataSourceForm" v-if="dataSettings.dataType == 'api'">
                                <div class="datastyle">
                                    <span style="margin-left: 7px">Api类型</span>
                                    <i-select class="fourInputWidth" v-model="dataSettings.apiStatus" :disabled="selectedChartType==='apiUrlType'" @on-change="seriesOnChange">
                                        <i-option class="rightFontSize" value="0">静态数据</i-option>
                                        <i-option class="rightFontSize" value="1">动态数据</i-option>
                                        <i-option class="rightFontSize" value="2">接口请求</i-option>
                                    </i-select>
                                </div>
                                <div class="datastyle" v-if="dataSettings.apiStatus == '0'">
                                    <span style="display: inline-block;text-align: left;width: calc(100% - 50px);">请自定义数据值:</span>
                                    <i-button style="width: 44px;" size="small" type="primary" @click="addEchartInfoData">编辑</i-button>
                                </div>
                                <div class="datastyle" v-if="dataSettings.apiStatus == '2'">
                                    <p>接口url:&nbsp;&nbsp;</p>
                                    <i-input v-model="dataSettings.apiUrl" :autosize="true" type="textarea" placeholder="请输入接口地址..."></i-input>
                                </div>
                                <div class="datastyle rightFontSize dataSourceForm" v-if="dataSettings.apiStatus == '1'">
                                    <div>
                                        <span>绑定数据集:</span>
                                        <i-select style="width: 136px" v-model="dataSettings.dataId" @on-change="onSelectApiData">
                                            <i-option class="rightFontSize" v-for="item in apiDataList" :value="item.dbId">{{ item.title }}</i-option>
                                        </i-select>
                                    </div>
                                </div>
                                <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能---------- -->
                                <div class="datastyle" v-if="dataSettings.apiStatus == '1'" >
                                    <span style="display: inline-block;text-align: left;width: calc(100% - 50px);" class="rightFontSize">自定义属性:</span>
                                    <i-switch size="small" v-model="dataSettings.isCustomPropName" />
                                </div>
                                <template v-if="dataSettings.apiStatus == '1' && dataSettings.isCustomPropName" >
                                    <div class="datastyle">
                                        <span>分类属性:</span>
                                        <i-select class="fourInputWidth" v-model="dataSettings.axisX" @on-change="onAxisXConfigChange">
                                            <i-option class="rightFontSize" v-for="item in dataSetFieldsList" :value="item.title">{{ item.fieldText }}</i-option>
                                        </i-select>
                                    </div>
                                    <div class="datastyle">
                                        <span style="margin-left: 12px">值属性:</span>
                                        <i-select class="fourInputWidth" :model.sync="dataSettings.axisY" v-model="dataSettings.axisY" @on-change="onAxisYConfigChange">
                                            <i-option class="rightFontSize" v-for="item in dataSetFieldsList" :value="item.title">{{ item.fieldText }}</i-option>
                                        </i-select>
                                    </div>
                                    <template v-if="isMultiChart || selectedChartType.indexOf('radar') !==-1 || selectedChartType == 'graph.simple'">
                                        <div class="datastyle">
                                            <span>系列属性:</span>
                                            <i-select class="fourInputWidth" v-model="dataSettings.series">
                                                <i-option v-for="item in dataSetFieldsList" :value="item.title">{{ item.title }}</i-option>
                                            </i-select>
                                        </div>
                                    </template>
                                    <template v-if="selectedChartType == 'graph.simple'">
                                        <Divider  style="margin: 20px 0 20px 0"></Divider>
                                        <div class="datastyle">
                                            <span>绑定节点关系数据集:</span>
                                            <i-select style="width: 48%" v-model="dataSettings.dataId1" @on-change="onSelectApiData2">
                                                <i-option v-for="item in apiDataList" :value="item.dbId">{{ item.title }}</i-option>
                                            </i-select>
                                        </div>
                                        <div class="datastyle">
                                            <span>来源属性:</span>
                                            <i-select class="fourInputWidth" :model.sync="dataSettings.source" v-model="dataSettings.source">
                                                <i-option v-for="item in dataSetFieldsList2" :value="item.title">{{ item.title }}</i-option>
                                            </i-select>
                                        </div>
                                        <div class="datastyle">
                                            <span>目标属性:</span>
                                            <i-select class="fourInputWidth" :model.sync="dataSettings.target" v-model="dataSettings.target">
                                                <i-option v-for="item in dataSetFieldsList2" :value="item.title">{{ item.title }}</i-option>
                                            </i-select>
                                        </div>
                                    </template>
                                </template>
                                <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能---------- -->
                            </div>

                            <!-- sql数据集 -->
                            <div class="datastyle rightFontSize dataSourceForm" v-if="dataSettings.dataType == 'sql'">
                                <div class="datastyle">
                                    <span>绑定数据集:</span>
                                    <i-select style="width: 136px" v-model="dataSettings.dataId" @on-change="onSelectSqlData">
                                        <i-option class="rightFontSize" v-for="item in sqlDataList" :value="item.dbId">{{ item.title }}</i-option>
                                    </i-select>
                                </div>
                                <div class="datastyle">
                                    <span>分类属性:</span>
                                    <i-select class="fourInputWidth" v-model="dataSettings.axisX" @on-change="onAxisXConfigChange">
                                        <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                        <i-option class="rightFontSize" v-for="item in dataSetFieldsList" :value="item.title">{{ item.fieldText }}</i-option>
                                        <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                    </i-select>
                                </div>
                                <div class="datastyle">
                                    <span style="margin-left: 12px">值属性:</span>
                                    <i-select class="fourInputWidth" :model.sync="dataSettings.axisY" v-model="dataSettings.axisY" @on-change="onAxisYConfigChange">
                                        <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                        <i-option class="rightFontSize" v-for="item in dataSetFieldsList" :value="item.title">{{ item.fieldText }}</i-option>
                                        <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                    </i-select>
                                </div>
                                <template v-if="isMultiChart || selectedChartType.indexOf('radar') !==-1 || selectedChartType == 'graph.simple'">
                                    <div class="datastyle">
                                        <span>系列属性:</span>
                                        <i-select class="fourInputWidth" v-model="dataSettings.series">
                                            <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                            <i-option v-for="item in dataSetFieldsList" :value="item.title">{{ item.title }}</i-option>
                                            <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                        </i-select>
                                    </div>
                                </template>
                                <!--分割线-->
                                <template v-if="selectedChartType == 'graph.simple'">
                                    <Divider  style="margin: 20px 0 20px 0"></Divider>
                                    <div class="datastyle">
                                        <span>绑定节点关系数据集:</span>
                                        <i-select style="width: 48%" v-model="dataSettings.dataId1" @on-change="onSelectSqlData2">
                                            <i-option v-for="item in sqlDataList" :value="item.dbId">{{ item.title }}</i-option>
                                        </i-select>
                                    </div>
                                    <div class="datastyle">
                                        <span>来源属性:</span>
                                        <i-select class="fourInputWidth" v-model="dataSettings.source">
                                            <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                            <i-option v-for="item in dataSetFieldsList2" :value="item.title">{{ item.title }}</i-option>
                                            <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                        </i-select>
                                    </div>
                                    <div class="datastyle">
                                        <span>目标属性:</span>
                                        <i-select class="fourInputWidth" :model.sync="dataSettings.target" v-model="dataSettings.target">
                                            <!-- update-begin---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                            <i-option v-for="item in dataSetFieldsList2" :value="item.title">{{ item.title }}</i-option>
                                            <!-- update-end---author:chenrui ---date:20231222  for：[issue/#881]api报表增加字段映射功能--修改变量命名---------- -->
                                        </i-select>
                                    </div>
                                </template>
                            </div>

                            <!-- json数据集 -->
                            <div class="datastyle rightFontSize dataSourceForm" v-if="dataSettings.dataType == 'json'">
                              <div>
                                <span>绑定数据集:</span>
                                <i-select style="width: 136px" v-model="dataSettings.dataId" @on-change="onSelectJsonData">
                                  <i-option class="rightFontSize" v-for="item in jsonDataList" :value="item.dbId">{{ item.title }}</i-option>
                                </i-select>
                              </div>
                            </div>   
                            
                            <!-- javaBean数据集 -->
                            <div class="datastyle rightFontSize dataSourceForm" v-if="dataSettings.dataType == 'javabean'">
                              <div>
                                <span>绑定数据集:</span>
                                <i-select style="width: 136px" v-model="dataSettings.dataId" @on-change="onSelectJavaBeanData">
                                  <i-option class="rightFontSize" v-for="item in javaBeanDataList" :value="item.dbId">{{ item.title }}</i-option>
                                </i-select>
                              </div>
                            </div>
                            <!-- 多维度处理  -->
                            <div class="datastyle" v-if="(dataSettings.dataType == 'sql' || dataSettings.apiStatus == '1' || dataSettings.apiStatus == '0') && (selectedChartType == 'mixed.linebar'||selectedChartType == 'bar.stack')|| selectedChartId=='bar.negative'">
                                <p>系列类型:</p>
                                <div style="margin-top: 5px;">
                                    <Row class="ivurow" style="margin-top: 5px;">
                                        <i-button type="primary" size="small" @click="seriesModal=true">新增</i-button>
                                    </Row>
                                    <i-table stripe :columns="seriesColumns" :data="seriesTypeData"></i-table>
                                </div>
                            </div>
                        <!-- 刷新配置 -->
                            <template class="rightFontSize" v-if="dataSettings.apiStatus==='1' || dataSettings.dataType == 'sql'">
                                <div class="datastyle">
                                    <span style="display: inline-block;text-align: left;width: calc(100% - 50px);" class="rightFontSize">定时刷新:</span>
                                    <i-switch size="small" v-model="dataSettings.isTiming" @on-change="timerChange"/>
                                </div>
                                <div class="datastyle" style="display: flex;align-items: center;" v-if="dataSettings.isTiming">
                                    <span style="display: inline-block;text-align: left;width: calc(100% - 100px);">刷新间隔:</span>
                                    <i-input size="small" type="number" v-model="dataSettings.intervalTime" style="width:100px" @on-blur="timerChange"><span slot="append">秒</span></i-input>
                                </div>
                            </template>
                            <i-button @click="runChart" type="primary" style="width: 100%;height: 36px;margin-top: 10%;">运行</i-button>
                        </tab-pane>

                        <!-- 条形码设置  -->
                        <tab-pane v-if="barcodeSettings" style="visibility: visible" :label="qrCodeLabel" name="name5" :class="'little-input'">
                            <j-barcode-setting @change="onBarcodeChange" :settings="barcodeSettings"></j-barcode-setting>
                        </tab-pane>

                        <!-- 二维码设置  -->
                        <tab-pane v-if="qrcodeSettings" style="visibility: visible" :label="codeLabel" name="name6" :class="'little-input'">
                            <j-qrcode-setting @change="onBarcodeChange" :settings="qrcodeSettings"></j-qrcode-setting>
                        </tab-pane>
                        <#-- update-begin---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报---------- -->
                        <!-- 填报控件设置  -->
                        <tab-pane v-if="designerObj.submitForm===1" style="visibility: visible" :label="formCompSetting" name="name7" :class="'little-input'">
                          <div  :style="{height: settingsHeight+'px', overflowY: 'auto'}">
                            <div id="design-attr-panel" ></div>
                          </div>
                        </tab-pane>
                        <#-- update-end---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报---------- -->
                    </Tabs>

                </card>
            </div>
        </div>
    </div>
    <j-files-ds-uploader v-if="singleFileDsShow" ref="singleFileDs" :settings="selectedSlgDs" @ok="singleFileDsOk" @close="singleFileDsClose"></j-files-ds-uploader>
    <!-- 打印配置弹框 -->
    <j-print-setting :show="printSettingShow" :settings="printSettings" :config="configString" @change="onPrintSettingChange"></j-print-setting>

    <!-- 查找替换弹框 -->
    <j-find-replace :show="replaceModalShow" :settings="findReplaceSetting" @close="onFindReplaceClose" @change="onFindReplaceChange"></j-find-replace>

    <j-view-setting :show="viewSettingShow" :settings="viewSettings" @change="onViewSettingChange"></j-view-setting>
    <!-- 批量设置单元格宽高 -->
    <j-batch-size-setting :show="batchSizeSettingShow" @change="batchSizeSettingOk" @cancel="batchSizeSettingCancel"></j-batch-size-setting>
    
    <#--共享数据源选择-->
    <j-shared-source-select-table v-if="sharedSourceShow" ref="sharedSourceSelectTableRef" @ok="sharedSourceSelectTableOk"/>
</div>

<script>

    var excel_config_id = "${config_id}";
    var excel_req_token = '';
    var excel_req_tenantId = '';
    var xs = null;
    var vm = null;
    let autoSaveFun;

    /**
     * 获取后台配置的报表配置
     */
    function getReportConfigJson() {
        let str = '${reportConfig}';
        return JSON.parse(str)
    }

    function load() {
        let token = window.localStorage.getItem('JmReport-Access-Token');
        if (token == "" || token == null){
            token = getRequestUrl().token;
        }
        excel_req_token = token
        let tenantId = window.localStorage.getItem('JmReport-Tenant-Id');
        if (tenantId == "" || tenantId == null){
            tenantId = getRequestUrl().tenantId;
        }
        excel_req_tenantId = tenantId;
        console.log("index_load--------------",token);
        // token = "e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg=="
        let reportConfig = getReportConfigJson();
        let colLength = 50,rowLength = 100, viewPageSize = [10,20,30], printPaper = []
        if(reportConfig['pageSize']){
            viewPageSize = reportConfig['pageSize']
        }
        if(reportConfig['col']){
            colLength = reportConfig['col']
        }
        if(reportConfig['row']){
            rowLength = reportConfig['row']
        }
        if(reportConfig['printPaper']){
            printPaper = reportConfig['printPaper']
        }
        let showGridLine = true;
        if(reportConfig['line']==false){
            showGridLine = false;
        }
        const options = {
            "domain": 'http://localhost:8080/jeecg-boot',
            "viewLocalImage":JM_VIEW_IMG_URL,//预览本地图片方法
            "uploadUrl":"/jmreport/upload", //统一上传地址
            "uploadExcelUrl":"/jmreport/importExcel?token="+token,//上传excel方法
            pageSize: viewPageSize, //分页条数
            printPaper: printPaper,
            domain:window.location.origin+baseFull,
            jmspeet_xxx_token:"e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg==",
            showToolbar: true,     //头部操作按钮
            showGrid: showGridLine,        //excel表格
            showContextmenu: true, //右键操作按钮
            view: {
                height: () => document.documentElement.clientHeight,
                width: () => document.documentElement.clientWidth,
            },
            row: {
                len: rowLength,
                height: 25,
                minRowResizerHeight:1 //拖拽行最小高度
            },
            col: {
                len: colLength,
                width: 100,
                minWidth: 60,
                height: 0,
                minColResizerHeight:1//拖拽列最小高度
            },
            style: {
                bgcolor: '#ffffff',
                align: 'left',
                valign: 'middle',
                textwrap: false,
                strike: false,
                underline: false,
                color: '#0a0a0a',
                font: {
                    name: 'Microsoft YaHei',
                    size: 10,
                    bold: false,
                    italic: false,
                },
            },
        };

        x.spreadsheet.locale('zh-cn');
        x.isLimitUse =false;
        x.spreadsheet.isLimitUse =false;
        xs = x.spreadsheet('#jm-sheet-wrapper', options)
                .onSave(function (data) {
                    //设置报表打印宽度
                    const dataRect = xs.data.getDataRect();
                    let dataRectWidth = 0;
                    if(dataRect){
                        dataRectWidth = dataRect.w;
                    }
                    //直接读取文本框的值
                 //   const printElWidth = xs.sheet.toolbar.toolPrintInputEl.input.el.value
                    data['dataRectWidth'] = dataRectWidth;
                    data['excel_config_id'] = excel_config_id;
                  //  data['printElWidth'] = Number(printElWidth) || dataRectWidth;
                  //  data['printElHeight'] = Number(xs.sheet.toolbar.toolPrintHeightInputEl.input.el.value)
                    data['toolPrintSizeObj'] = xs.data.toolPrintSizeObj;
                    <#-- update-begin---author:chenrui ---date:20240315  for：[QQYUN-8287]python引擎开关放到全局---------- -->
                    if(vm.pyGroupEngine){
                        data.pyGroupEngine = vm.pyGroupEngine;
                    }else{
                        data.pyGroupEngine = false;
                    }
                    data['querySetting'] = vm.querySetting;
                    <#-- update-end---author:chenrui ---date:20240315  for：[QQYUN-8287]python引擎开关放到全局---------- -->
                    <#-- update-begin---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报---------- -->
                    data['submitHandlers'] = vm.submitHandlersData
                    <#-- update-end---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报---------- -->
                    data['queryFormSetting'] = vm.queryFormSetting
                    console.log("data: ", data)
                    $jm.excelSave(data, token,function (res) {
                        xs.tip("保存成功!");
                        let refresh = res.isRefresh;
                        vm.designerObj.updateCount = res.updateCount;
                        if(refresh && refresh==true){
                            //update-begin---author:wangshuai---date:2024-01-23---for:【QQYUN-8041】 新建报表，列表不刷新---
                            //发送刷新列表的消息
                            window.opener.postMessage({
                                action:'refresh',
                            }, '*');
                            //update-end---author:wangshuai---date:2024-01-23---for:【QQYUN-8041】 新建报表，列表不刷新---
                            window.location.reload()
                        }
                    });
                })
                .onAddChart(function(a){
                    vm.addChartModule();
                })
                .onSelectChart(function(data){
                    vm.clearRightTabpane();
                    setTimeout(()=>{
                        vm.selectChart(data);
                    },200)
                })
                .onChartDelete(function(){
                    vm.chartsflag=false;
                    vm.rightTabName='name8';
                })
                .onSettingEvent(function (e, param) {
                    if(e==='clickcell'){
                        vm.onClickCell(param)
                        //是否在弹窗情况下
                        //TODO 先注释掉获取单元格的方法
                        // if(vm.commonFunction){
                        //   let ci = param.ci;
                        //   let ri = param.ri+1;
                        //   //对列转换成英文字母
                        //   let excelStr = vm.excelColIndexToStr(ci);
                        //   //是否选中函数
                        //   if(vm.interpretation){
                        //       vm.functionText = excelStr+ri
                        //       vm.expression = "="+vm.interpretation+"("+excelStr+ri+")"
                        //   }
                        // }
                        if( vm.excel.direction=='right'){
                          vm.wayDisabled = true;
                        }else{
                          vm.wayDisabled = false;
                        }
                    }else if(e==='print-background'){
                        vm.handlePrintBackground(param)
                    }else if(e==='print-setting'){
                        vm.onPrintSetting(param)
                    }else if(e==='view-setting'){
                        vm.onViewSetting(param)
                    }else if(e==='export-config'){
                        vm.exportReportConfig()
                    }else if(e==='batch-size-setting') {
                        vm.onBatchSizeSetting()
                    }else if(e==='freezeLineColor'){
                        // 冻结单元格点击事件
                        vm.onFreezeSetting();
                    }else if(e==='find-replace'){
                        // 替换点击事件
                        vm.onReplaceShow()
                    //update-begin---author:wangshuai---date:2024-09-24---for:【TV360X-2502】选择字典时 可加个链接 去新增字典或可以直接新增---
                    }else if(e === 'openDict'){
                        vm.$refs.dataDictionary.dictShow = true;
                        vm.loadDictData = param;
                    }
                    //update-end---author:wangshuai---date:2024-09-24---for:【TV360X-2502】选择字典时 可加个链接 去新增字典或可以直接新增---
                })
                // 自定义校验
                .onValidate(function (type, cell) {
                    if(type === 'editor'){
                        //此事件 cell对象只回传了这三个属性值
                        let { flag, text } = vm.validateDbExpression(cell.text)
                        xs.updateEditor({error: !flag, text: text})
                    }
                })
                .onUploadExcel(function (res) {
                   if(!res.success) return;
                   const xsData ={...xs.getData()};
                    let a = res.result
                    Object.keys(a).map(k=>{
                        xsData[k] = a[k]
                    })
                   xs.loadData(xsData);
               })
                .onCellExpress(function (res) {
                     vm.functionSearch = ""
                     vm.functionListUse = vm.functionList;
                     vm.functionTypeUse = vm.functionType;
                     vm.customExpressionShow=true
                     //记录坐标
                     if(res){
                       vm.expression=res 
                       //判断是哪个函数，循环list
                       let functionList = vm.functionList;
                       let left = 0;
                       let right = 0;
                       let text ="";
                       for (let i = 0; i <functionList.length; i++) {
                         let functionElement = functionList[i]['name'].split(",");
                         for (let j = 0; j <functionElement.length; j++) {
                            if(text && text.indexOf(functionElement[j])>0){
                              text = functionElement[j];
                              left = i;
                              right = j;
                            }else{
                              if(vm.expression.indexOf(functionElement[j])>0){
                                text = functionElement[j];
                                left = i;
                                right = j;
                              } 
                            }
                         }
                       }
                       vm.commonFunction=true
                       vm.updateFunctionList(vm.functionList[left])
                       vm.leftFunctionIndex=left
                       vm.rightFunctionIndex=right
                       vm.interpretation= text;
                       return;
                     }
                    vm.commonFunction=true
                    vm.updateFunctionList(vm.functionList[0])
                    vm.leftFunctionIndex=0
                    vm.rightFunctionIndex=0
                    vm.interpretation= "sum"
                }).onLoopBlockChooseDbCode((dbCode,fn)=>{
                    console.log("aaa",dbCode,fn)
                    if(dbCode && dbCode.length>1){
                        vm.loopDsChooseCallback = fn
                        vm.loopDataSources = dbCode.reverse()
                        vm.loopDs = vm.loopDataSources[0]
                        vm.loopDsChooseModalVisible =true;
                    }
                });


        // issues/I4V3YW 获取屏幕的可见宽度
        xs.watchScreenInnerWidth(()=>{
            //获取表格实际能见宽度
            let width = document.documentElement.clientWidth - 100;
            if(vm.propsContentShow){
                width-=250;
            }
            if(vm.dataShow){
                width-=220;
            }
            return width;
        });
        $jm.excelGet(excel_config_id,(res)=> {
            //update-begin---author:chenrui ---date:20240829  for：修复控件配置模块渲染不稳定问题------------
            if(!res){
                // 报表数据为空
                if(vm.designerObj.submitForm) {
                    let jsonStr = {
                        submitForm: vm.designerObj.submitForm
                    }
                    xs.loadData(jsonStr);
                }
                return;
            }
            //update-end---author:chenrui ---date:20240829  for：修复控件配置模块渲染不稳定问题------------
            //update-begin---author:chenrui ---date:20240904  for：填报报表默认选中填报tab页------------
            if(vm.designerObj.submitForm===1){
                vm.leftTabName = "submitSetting";
            }else{
                vm.leftTabName = "querySetting";
            }
            //update-end---author:chenrui ---date:20240904  for：填报报表默认选中填报tab页------------
            //加入预览地址
            //update-begin---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
            xs.data.settings.viewUrl = window.location.origin+api.view+excel_config_id
            if(excel_req_token && excel_req_token!="null"){
              xs.data.settings.viewUrl = xs.data.settings.viewUrl +'?token='+excel_req_token
            }
            if(excel_req_tenantId && excel_req_tenantId!=="null"){
                if(xs.data.settings.viewUrl.indexOf("?") !== -1){
                    xs.data.settings.viewUrl = xs.data.settings.viewUrl +'&tenantId='+excel_req_tenantId
                }else{
                    xs.data.settings.viewUrl = xs.data.settings.viewUrl +'?tenantId='+excel_req_tenantId
                }
            }
            //update-end---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
            var str = res.jsonStr;
            if(!str) return;
            //页面加载时设置报表宽度
            try{
                const jsonStr = JSON.parse(str);
                console.log('jsonstr', jsonStr)
                //update-begin---author:chenrui ---date:20240829  for：修复控件配置模块渲染不稳定问题------------
                if(res.submitForm){
                    jsonStr.submitForm = res.submitForm;
                }
                //update-end---author:chenrui ---date:20240829  for：修复控件配置模块渲染不稳定问题------------
                // 设置增强
                vm.setEnhanceConfig(res.cssStr, res.jsStr)
                if(jsonStr.chartList)
                {
                    jsonStr.chartList.forEach(function(item){
                        let config = JSON.parse(item.config);
                        if (config.geo){
                            if (loadMap){
                                loadMap && loadMap(item)
                            }
                        }
                    })
                }
                xs.data.settings.printElWidth = jsonStr.printElWidth || 0;
                xs.data.printElHeight = jsonStr.printElHeight ||  1047; //默认a4纸大小
                //  xs.sheet.toolbar.toolPrintHeightInputEl.input.el.value =  xs.data.printElHeight;
                xs.loadData(jsonStr);
                //update-begin---author:chenrui ---date:20240313  for：[QQYUN-8287]【分组新实现】采用pandas实现数据分组功能对接------------
                if(jsonStr.pyGroupEngine){
                    vm.pyGroupEngine = jsonStr.pyGroupEngine;
                }else{
                    vm.pyGroupEngine = false;
                }
                //update-end---author:chenrui ---date:20240313  for：[QQYUN-8287]【分组新实现】采用pandas实现数据分组功能对接------------
                if(jsonStr.settings){
                    if(jsonStr.settings.showGrid == false){
                        vm.gridLine = false
                    }
                }
                //update-begin---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报------------
                if(jsonStr.submitHandlers){
                    vm.submitHandlersData = jsonStr.submitHandlers
                    vm.updateSubmitTables()
                }
                //update-end---author:chenrui ---date:20240828  for：[TV360X-1888]【积木报表】在线填报------------
                if(jsonStr.queryFormSetting){
                    vm.queryFormSetting = jsonStr.queryFormSetting
                    vm.onQueryFormDbChange()
                }
                if(jsonStr.background){
                    vm.backgroundSettings = jsonStr.background
                }
                if(jsonStr.printConfig && jsonStr.printConfig.isBackend){
                    // 有套打
                    let printBackgroundImg = jsonStr.imgList.filter(item=>item.isBackend===true)
                    if(printBackgroundImg && printBackgroundImg.length > 0) {
                        vm.printBackgroundSettings['url'] = printBackgroundImg[0].src
                    }
                }
            }catch(error){
                console.error('jsonStr数据解析报错:', error)
                vm.$Message.warning('配置有误,请检查数据JSON配置项！');
            }
            setTimeout(function(){
                if (xs.data.chartList && xs.data.chartList.length > 0){
                    //vm.tabPaneShow();
                    vm.refreshAllChart(xs.data.chartList);
                }
            },300)
            //启动自动保存
            startAutoSave(token, excel_config_id);
        },(res)=>{
            xs.tip(res.message);
        });
        /*xs.sheet.toolbar.toolPrintInputEl.input.el.onchange=(e=>{
            var clientWidth = document.documentElement.clientWidth;
            var remainingWidth = clientWidth - e.target.value - 330;
            if (remainingWidth<300){
                xs.sheet.horizontalScrollbar.el.el.style.overflowX="scroll";
            }else {
                xs.sheet.horizontalScrollbar.el.el.style.overflowX="hidden";
            }
        })*/
    }

</script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/js/util.js?${CACHE_VERSION}"></script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/js/biz/design.js?${CACHE_VERSION}"></script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/cdn/vue/md5.min.js?${CACHE_VERSION}"></script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/js/biz/SignMd5Util.js?${CACHE_VERSION}"></script>
<script>
     window.onbeforeunload = function(event){
	   return '您可能有数据没有保存';
     };
</script>
<#include "./common/tj.ftl">
</body>
</html>
