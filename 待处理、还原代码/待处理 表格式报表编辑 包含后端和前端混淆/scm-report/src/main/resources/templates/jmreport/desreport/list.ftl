<#assign CACHE_VERSION = "v=1736231838.10">
<!DOCTYPE html>
<html>
<head>
<script>
    let base = "${base}";
    let baseFull = "${base}"+"${customPrePath}";
    let roleAuthStr = "${roleAuth}";
    // 是否自定义实现了token鉴权逻辑
    let noTokenImpl = ${noTokenImpl!'false'};
    <#-- update-begin---author:chenrui ---date:20241025  for：[TV360X-2657]【积木报表】集成版付费去logo功能---------- -->
    // 自定义logo
    let customLogo = ${customLogo!'{}'};
    if(customLogo && customLogo.enable){
        let title = '报表在线设计';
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
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>报表在线设计—积木报表</title>
    <#include "./common/resource.ftl">
    <link rel="stylesheet" href="${base}${customPrePath}/jmreport/desreport_/corelib/cust.css?${CACHE_VERSION}">
    <link rel="shortcut icon" href="${base}${customPrePath}/jmreport/desreport_/corelib/logo.png?${CACHE_VERSION}" type="image/x-ico">
    <link rel="stylesheet" href="${base}${customPrePath}/jmreport/desreport_/cdn/layui/css/layui.css?${CACHE_VERSION}" media="all">
</head>
<body style="background: #ffffff">
<style>

    .ivu-page,
    .ivu-page-prev,
    .ivu-page-next,
    .ivu-select-selection,
    .ivu-select-dropdown,
    .ivu-page.mini .ivu-page-options-elevator input
    {
        background-color: #ffffff;
        color: #515a6e;
    }
    .page{
        display: flex;
        justify-content: center;
        -webkit-box-pack: center;
    }
    .ivu-page-item{
        background-color: #ffffff;
        border: 1px solid rgba(131, 125, 125, 0.5);
    }
    .ivu-page-item-active{
        background-color: white;
        border: 1px solid #409eff;
    }
    .ivu-page-item a{
        margin: 0 6px;
        text-decoration: none;
        color: #515a6e;
    }
    .ivu-page-next a, .ivu-page-prev a {
        font-size: 14px;
        color: #515a6e;
    }
    .ivu-spin-fix{
        background-color: rgba(131, 125, 125, 0.5);
    }
    .excel-view-item{
        .ivu-checkbox-inner{
            background-color: #ffffff0a;
            border: 1px solid #7b8598;
        }
        .ivu-checkbox-checked{
            .ivu-checkbox-inner{
                border: 1px solid #9aa5b8;
                background-color: #2d8cf0;
            }
        }
    }

</style>
<style>
    .title{
        font-size: 20px;
        color: #000000;
        text-align: center;
        line-height: 60px;
        font-weight: 500;
    }
    .ivu-layout-sider {
        transition: all .2s ease-in-out;
        position: relative;
        background: #ffffff;
    }
    .ivu-layout {
        display: flex;
        -webkit-box-orient: vertical;
        -webkit-box-direction: normal;
        flex-direction: column;
        -webkit-box-flex: 1;
        flex: auto;
        background: #ffffff;
    }
    .ivu-menu-dark.ivu-menu-vertical .ivu-menu-opened .ivu-menu-submenu-title  {
        background: #ffffff;
    }
    .ivu-menu-dark.ivu-menu-vertical .ivu-menu-opened {
        background: #ffffff;
    }
    .ivu-upload-list{
        display: none;
    }
    .ivu-table-tip table tbody tr td{
        background-color: ffffff;
        color: #000000;
    }
    .ivu-select-dropdown-list .ivu-select-item-focus{
        background: none !important;
    }
    /*列表底部tooltip字体大小*/
    .tooltip-footer-font-size .ivu-tooltip-inner{
        font-size: 12px;
    }
    .tooltip-footer-font-size{
        font-size: 12px;
    }
    .layout .exportlog,.recyclebin,.sharelog,.sharedsource, .export-jobs{
        margin-left: 18px;
        height: 30px;
        display: flex;
        align-items: center;
        span{
            margin-top: 4px;
        }
    }
    .layout .template{
        margin-left: 14px;
        margin-right: 10px;
        height: 30px;
        display: flex;
        align-items: center;
    }
    .layout .recyclebin, .exportlog, .sharedsource, .template, .export-jobs{
        margin-top: 10px;
    }
    .layout .exportlog:hover,.recyclebin:hover,.sharelog:hover,.sharedsource:hover,.template:hover, .export-jobs:hover{
        background:#eaf4fe;
    }
    .layout .thumb {
        margin: 0;
        padding: 0;
    }
    .thumb .icon-folder-background {
        object-fit: contain;
    }
    .report-create-dropdown{
        margin-top: 54px;
    }
    .report-create-dropdown, .report-create-dropdown .ivu-dropdown-rel{
        width: 100%;
    }
    .layout {
        .layout-footer{
            position: absolute;
            bottom: 6px;
            text-align: center;
            width: 100%;
            font-size: 14px;
            color: #ccc !important;
        }
        .spacing {
            cursor: pointer;
            color: #ccc !important;
            margin-right: 10px;
        }
        .spacing:last-child {
            margin-right: 0;
        }
        .search-report-name{
            margin: 10px;
            width: 200px;
        }
    }
</style>
<!--引入自定义组件-->
<#include "./template/list.ftl">
<div id="app" style="padding-left: 30px">
    <div class="layout" style="margin-left: -30px;margin-top: -10px;" style="height: 100%">
      <#-- update-begin---author:chenrui ---date:20240729  for：[TV360X-1884]通过security登录的显示登出按钮---------- -->
      <div style="background-color: #1890FF;height: 47px; position:relative">
        <svg @click="openWindow(customLogo.domainUrl||'http://www.jimureport.com/')" class="aui-logo" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="260" height="70" viewBox="0 0 260 70" enable-background="new 0 0 260 70" xml:space="preserve">
          <image v-if="!customLogo.logo" id="image0" width="260" height="70" x="0" y="0" href="data:image/png;base64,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"></image>
          <image v-else id="image0" width="260" height="70" x="0" y="0" :href="customLogo.logo"></image>
        </svg>
        <span @click="openWindow(customLogo.domainUrl||'http://www.jimureport.com/')" class="jimu-header">欢迎进入{{customLogo.title||'积木报表'}}工作台</span>
        <span class="header-right">
            <#if request.session?? && request.session.getAttribute('switchJimuDrag')?? && request.session.getAttribute('switchJimuDrag') == 'true'>
            <a class="jimu-logout jimu-switch" href="${base}${customPrePath}/drag/list">
                <img src="${base}${customPrePath}/jmreport/desreport_/images/jimu-drag.svg"></img>
                进入<b>积木BI</b>工作台
            </a>
                &nbsp;&nbsp;
            </#if>
            <#if loginFrom?? && loginFrom ?length gt 0 && loginFrom=='jimu_example'>
            <a class="jimu-logout" href="${base}${customPrePath}/logout">
                <i class="ivu-icon ivu-icon-ios-power" style="font-size: 20px;"></i>
                <span>退出登录</span>
            </a>
            </#if>
        </span>
      </div>
      <#-- update-end---author:chenrui ---date:20240729  for：[TV360X-1884]通过security登录的显示登出按钮---------- -->
        <Layout>
            <Sider style="width: 260px;max-width: 260px;flex: 260px;">
              <i-input class="search-report-name" v-model="searchText" @keyup.enter.native="enterSearchClick" placeholder="输入报表名称，回车搜索" clearable @on-change="searchReportNameChange"></i-input>
              <div style="cursor: pointer" :class="menuitem === 'template'?'template ivu-tree-title-selected':'template'"  @click="onMenuSelect('template')">
                  <Icon style="font-size: 18px;color:rgb(255, 206, 69);position: relative;top: -2px;margin-left: 14px;" class="ivu-icon ivu-icon-md-star"></Icon>
                  <span style="margin-left: 6px">模板案例</span>  
              </div>
              <j-left-category-tree ref="jLeftCatoryTreeRef" @type-change="handleTypeChange"></j-left-category-tree>
              <Divider size="small" style="margin: 10px 0"></Divider>
              <div style="padding: 0 10px;cursor: pointer">
                <div :class="menuitem === 'sharelog'?'sharelog ivu-tree-title-selected':'sharelog'"  @click="onMenuSelect('sharelog')">
                  <Icon style="font-size: 18px;margin-top: 4px;" type="ios-share-alt"></Icon>
                  <span>分享记录</span>
                </div>
                
                <#-- update-begin---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                <div :class="menuitem === 'exportJobs'?'export-jobs ivu-tree-title-selected':'export-jobs'"  @click="onMenuSelect('exportJobs')">
                  <Icon style="font-size: 18px;margin-top: 4px;" type="ios-stopwatch" ></Icon>
                  <span>定时导出</span>
                </div>
                <#-- update-end---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                <div :class="menuitem === 'sharedSource'?'sharedsource ivu-tree-title-selected':'sharedsource'"  @click="onMenuSelect('sharedSource')">
                  <img src="${base}${customPrePath}/jmreport/desreport_/images/shared-source-list.png" style="width: 14px;margin-left: 4px;margin-top: 4px;"/>
                  <span style="margin-left: 2px">共享数据集</span>
                </div>
                <div :class="menuitem === 'recycleBin'?'recyclebin ivu-tree-title-selected':'recyclebin'" @click="onMenuSelect('recycleBin')">
                  <Icon style="font-size: 18px;margin-top: 4px;" type="md-trash"></Icon>
                  <span>回收站</span>
                </div>
              </div>
              <div slot="trigger"></div>
            </Sider>
            <Tabs v-model:value="tabpan" style="width: 100%;overflow-y: hidden" @on-click="tabsClick" :style="{'height': rightHeight +'px'}">
                <tab-pane :icon="menuitem=='recycleBin'?'md-trash':'md-desktop'" :label="getReportLabel" name="name1" class="jimu-tab" v-if="menuitem!='exportLog' && menuitem!='sharelog' && menuitem !='sharedSource' && menuitem != 'template' && menuitem != 'exportJobs'">
                  <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 10px">
                    <div style="display: flex">
                      <Dropdown v-if="menuitem!='recycleBin' && previewModel !='view'" @on-click="onCreateBtnClick" trigger="click" style="margin-right:10px">
                        <i-button v-if="menuitem!='recycleBin' && previewModel !='view'" type="primary" style="font-size: 14px">
                            <Icon type="md-add" siez="18"></Icon>
                            新建报表
                        </i-button>
                        <Dropdown-menu slot="list">
                          <Dropdown-item name="dataReport" >数据报表</Dropdown-item>
                          <Dropdown-item name="submitForm" >在线填报</Dropdown-item>
                        </Dropdown-menu>
                      </Dropdown>
                      <input type="file" accept=".json" id="fileInput" ref="fileInput" style="display: none" @input="handleFileUpload">
                      <i-button icon="ios-cloud-upload-outline" style="margin-right: 5px;" type="primary" @click="uploadFile" v-if="menuitem!='recycleBin'">导入报表</i-button>
                      <i-button icon="md-trash" style="margin-left: 5px;" type="primary" @click="clearRecycleBin" v-if="menuitem=='recycleBin'">清空回收站</i-button>
                      <i-button icon="ivu-icon ivu-icon-md-move" style="margin-left: 5px;" type="primary" @click="batchMoveClick" v-if="menuitem!='recycleBin' && selectJimureportData.length>0">批量移动</i-button>
                    </div>
                    <div class="page">
                        <Page :total="page.total"
                              show-total
                              show-elevator
                              :page-size="page.size"
                              show-sizer
                              @on-change="handleCurrentChange"
                              @on-page-size-change="handleSizeChange"
                              size="small">
                        </Page>
                    </div>
                    <div>
                      <i-select
                              transfer="true"
                              v-model="previewModel"
                              size="small"
                              style="width: 78px;text-align: center;"
                              @on-change="listStyleChange">
                        <i-option  value="view" style="font-size: 10px">视图</i-option>
                        <i-option  value="list" style="font-size: 10px">列表</i-option>
                      </i-select>
                    </div>
                  </div>
                    <div style="display: flex;flex-wrap: wrap;" v-if="previewModel =='view'" :style="{'max-height':rightHeight - 125 +'px','overflow-y':'auto'}">
                        <div class="excel-view-item excel-list-add" v-if="menuitem!='recycleBin'">
                          <Dropdown class="report-create-dropdown" transfer @on-click="onCreateBtnClick" trigger="click" style="margin-right:10px">
                            <a src="javascript:void(0)">
                              <i class="ivu-icon ivu-icon-md-add" style="font-size:20px; padding-bottom: 5px;"></i>
                              <p style="letter-spacing: 2px;font-size: 14px;">新建报表</p>
                            </a>
                            <Dropdown-menu slot="list">
                              <Dropdown-item name="dataReport" >数据报表</Dropdown-item>
                              <Dropdown-item name="submitForm" >在线填报</Dropdown-item>
                            </Dropdown-menu>
                          </Dropdown>
                        </div>

                        <!-- 循环开始 &ndash;&gt;-->
                        <div
                                v-for="(item,index) in dataSource"
                                :key="index"
                                class="excel-view-item"
                                @mouseenter="handleMouseEnter(item)"
                                @mouseleave="handleMouseLeave(item)">

                            <!-- 缩略图 &ndash;&gt;-->
                            <div class="thumb" style="cursor: pointer" @click="floderHandleClick(item)">
                                <div v-if="menuitem!='recycleBin'" style="position: absolute;top: 4px;left: 6px" @click.stop="">
                                  <Checkbox v-model="item.checked" v-if="item.editable || item.checked"  @on-change="(flag) => handleCheckBox(flag,item)"></Checkbox>
                                </div>
                                <img :src="getThumbSrc(item)" v-if="item.type!='report'"/>
                                <img v-else src="${base}${customPrePath}/jmreport/desreport_/images/solder.png" class="icon-folder-background"></img>
                                <div class="excel-edit-container">
                                    <a :key="item.id" v-if="item.editable && menuitem!='recycleBin' && item.type!='report'" :href="getExcelEditUrl(item)" target="_blank">
                                        设计
                                    </a>
                                </div>
                            </div>

                            <!-- 底部 &ndash;&gt;-->
                            <div class="item-footer">
                                <Tooltip :content="item.name" placement="top-start" :transfer="true">
                                    <template slot="content">
                                        <span class="tooltip-footer-font-size">{{item.name}}</span>
                                    </template>
                                    <div class="item-name">
                                        {{ item.name }}
                                    </div>
                                </Tooltip>
                                <div v-if="menuitem!='recycleBin' && item.type!='report'">
                                    <a class="opt-show" :href="getExcelViewUrl(item)" target="_blank">
                                        <Tooltip content="预览报表" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-eye-outline" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" v-show="userMessage" @click="setTemplate(item,1)">
                                        <Tooltip content="收藏模板" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-star-outline" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" @click="handleDelete(item)">
                                        <Tooltip content="删除报表" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" @click="handleCopy(item)">
                                        <Tooltip content="复制报表" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
<#--                                    <a class="opt-show" @click="handleMove(item)">-->
<#--                                      <Tooltip content="移动报表" placement="top" class="tooltip-footer-font-size">-->
<#--                                        <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #bcc9d4"></i>-->
<#--                                      </Tooltip>-->
<#--                                    </a>-->
                                    <a class="opt-show" @click="handleShare(item.id)">
                                        <Tooltip content="分享" placement="top">
                                            <i class="ivu-icon ivu-icon-ios-share-alt" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                </div>
                                <div v-else-if="menuitem!='recycleBin'">
                                  <a class="opt-show" @click="handleDeleteDictory(item)">
                                    <Tooltip transfer content="删除文件夹" placement="top" class="tooltip-footer-font-size">
                                      <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px"></i>
                                    </Tooltip>
                                  </a>
<#--                                  <a class="opt-show" @click="handleMoveDictory(item)">-->
<#--                                    <Tooltip transfer content="移动文件夹" placement="top" class="tooltip-footer-font-size">-->
<#--                                      <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #bcc9d4"></i>-->
<#--                                    </Tooltip>-->
<#--                                  </a>-->
                                </div>
                                <div style="margin-left: 14%;" v-else>
                                    <a class="opt-show" @click="handleReduction(item)">
                                        <Tooltip :content="item.type!='report'?'还原报表':'还原文件夹'" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-refresh" style="font-size: 16px;transform: rotate(200deg)"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" @click="handleRealDelete(item)">
                                        <Tooltip :content="item.type!='report'?'彻底删除报表':'彻底删除文件夹'" placement="top" transfer class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-md-trash" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                </div>

                            </div>
                        </div>
                        <div v-if="menuitem==='recycleBin' && dataSource && dataSource.length===0" style="text-align: center;padding: 10px 10px;text-align: center;width: 100%;margin-top: 20px">
                            <img src="${base}${customPrePath}/jmreport/desreport_/images/nodata.png" style="width:400px">
                        </div>
                        <!-- 循环结束 &ndash;&gt;-->
                    </div>
                  <div v-else style="padding: 10px 10px" :style="{'max-height':rightHeight - 125 +'px','overflow-y':'auto'}">
                    <i-table size="small" style="margin-top: 10px"  border :columns="listColumns" :data="dataSource" @on-select="onSelectAll" @on-select-cancel="onSelectCancel" @on-select-all="onSelectAll" @on-select-all-cancel="onSelectAllCancel">
                      <template slot-scope="{ row, index }" slot="action">
                          <template v-if="menuitem!='recycleBin' && row.type!='report'">
                              <a class="opt-list-show" :href="getExcelViewUrl(row)" target="_blank">
                                  <Tooltip transfer="true" content="预览报表" placement="top">
                                      <i class="ivu-icon ivu-icon-ios-eye-outline" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                              <a class="opt-list-show" :href="getExcelEditUrl(row)" target="_blank">
                                  <Tooltip transfer="true" content="编辑" placement="top">
                                      <i class="ivu-icon ivu-icon-md-create" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                              <a class="opt-list-show" v-show="userMessage" @click="setTemplate(row,1)">
                                  <Tooltip transfer="true" content="收藏模板" placement="top">
                                      <i class="ivu-icon ivu-icon-ios-star-outline" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                              <a class="opt-list-show" @click="handleDelete(row)">
                                  <Tooltip transfer="true" content="删除报表" placement="top">
                                      <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                              <a class="opt-list-show" @click="handleCopy(row)">
                                  <Tooltip transfer="true" content="复制报表" placement="top">
                                      <i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
<#--                              <a class="opt-show" @click="handleMove(row)">-->
<#--                                <Tooltip transfer="true" content="移动报表" placement="top" class="tooltip-footer-font-size">-->
<#--                                  <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #696969"></i>-->
<#--                                </Tooltip>-->
<#--                              </a>-->
                              <a class="opt-list-show" @click="handleShare(row.id)">
                                  <Tooltip transfer="true" content="分享" placement="top">
                                      <i class="ivu-icon ivu-icon-ios-share-alt" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                          </template>
                          <template v-else-if="menuitem!='recycleBin'">
                            <a class="opt-show" @click="handleDeleteDictory(row)">
                              <Tooltip transfer content="删除文件夹" placement="top" class="tooltip-footer-font-size">
                                <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px;color: #696969"></i>
                              </Tooltip>
                            </a>
<#--                            <a class="opt-show" @click="handleMoveDictory(row)">-->
<#--                              <Tooltip transfer content="移动文件夹" placement="top" class="tooltip-footer-font-size">-->
<#--                                <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #696969"></i>-->
<#--                              </Tooltip>-->
<#--                            </a>-->
                          </template>
                          <template v-else>
                              <a class="opt-list-show" @click="handleReduction(row)">
                                  <Tooltip :content="row.type!='report'?'还原报表':'还原文件夹'" placement="top" transfer class="tooltip-footer-font-size">
                                      <i class="ivu-icon ivu-icon-ios-refresh" style="font-size: 16px;transform: rotate(200deg)"></i>
                                  </Tooltip>
                              </a>
                              <a class="opt-list-show" @click="handleRealDelete(row)">
                                  <Tooltip :content="row.type!='report'?'彻底删除报表':'彻底删除文件夹'" placement="top" transfer class="tooltip-footer-font-size">
                                      <i class="ivu-icon ivu-icon-md-trash" style="font-size: 16px"></i>
                                  </Tooltip>
                              </a>
                          </template>
                      </template>
                    </i-table>
                  </div>
                </tab-pane>
                <tab-pane icon="ios-share-alt" label="分享记录" name="name1" class="jimu-tab" v-if="menuitem==='sharelog'">
                  <j-share-log-list ref="shareLogRef"/>
                </tab-pane>
                <tab-pane icon="ios-share" label="导出记录" name="name1" class="jimu-tab" v-if="menuitem==='exportLog'">
                  <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 10px">
                    <div>
                      <i-input v-model="name" @keyup.enter.native="loadData" placeholder="输入批次编号，回车搜索"></i-input>
                    </div>
                    <div class="page">
                      <Page :total="page.total"
                            show-total
                            show-elevator
                            :page-size="page.size"
                            show-sizer
                            @on-change="handleCurrentChange"
                            @on-page-size-change="handleSizeChange"
                            size="small">
                      </Page>
                    </div>
                    <div>
                    </div>
                  </div>
                  <div style="padding: 10px 10px" :style="{'max-height':rightHeight - 125 +'px','overflow-y':'auto'}">
                    <i-table size="small" style="margin-top: 10px"  border :columns="exportColumns" :data="dataSource">
                      <template slot-scope="{ row, index }" slot="action">
                        <#-- update-begin---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                        <a class="opt-list-show" @click="handleDownloadExportLog(row)" target="_blank" v-if="row.status === 'success'">
                          下载
                        </a>
                        <Divider type="vertical" v-if="row.status === 'success'"></Divider>
                        <a class="opt-list-show" @click="handleDeleteExportLog(row)" target="_blank" v-if="row.status !== 'doing'">
                          删除
                        </a>
                          <#-- update-end---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                      </template>
                    </i-table>
                  </div>
                </tab-pane>
                <tab-pane :label="sharedSourceLabel" name="name1" class="jimu-tab" v-if="menuitem==='sharedSource'">
                  <j-shared-source-list ref="sharedSourceRef"/>
                </tab-pane>
                <#-- update-begin---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                <tab-pane icon="ios-stopwatch" label="定时导出" name="name1" class="jimu-tab" v-if="menuitem==='exportJobs'">
                    <j-export-jobs-list ref="sharedSourceRef"/>
                </tab-pane>
                <#-- update-end---author:chenrui ---date:20241120  for：[QQYUN-9527]【积木报表】积木报表定时导出报表配置---------- -->
                <tab-pane icon="md-options" label="模板案例" name="name1" class="jimu-tab" v-if="menuitem!='recycleBin' && menuitem!='exportLog' && menuitem!='sharelog' && menuitem !='sharedSource' && menuitem=='template'">
                  <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 10px">
                    <div></div>
                    <div class="page">
                        <Page :total="page.total"
                              show-total
                              show-elevator
                              :page-size="page.size"
                              show-sizer
                              @on-change="handleCurrentChange"
                              @on-page-size-change="handleSizeChange"
                              size="small">
                        </Page>
                    </div>
                    <div>
                        <i-select
                                transfer="true"
                                v-model="previewModel"
                                size="small"
                                style="width: 78px;text-align: center;"
                                @on-change="listStyleChange">
                          <i-option  value="view" style="font-size: 10px">视图</i-option>
                          <i-option  value="list" style="font-size: 10px">列表</i-option>
                        </i-select>
                      </div>
                    </div>
                    <div style="display: flex;flex-wrap: wrap;" v-if="previewModel =='view'" :style="{'max-height':rightHeight - 125 +'px','overflow-y':'auto'}">

                        <!-- 循环开始 &ndash;&gt;-->
                        <div
                                v-for="(item,index) in dataSource"
                                :key="index"
                                class="excel-view-item"
                                @mouseenter="handleMouseEnter(item)"
                                @mouseleave="handleMouseLeave(item)">

                            <!-- 缩略图 &ndash;&gt;-->
                            <div class="thumb" @click="floderHandleClick(item)" style="cursor: pointer">
                              <img :src="getThumbSrc(item)" v-if="item.type!='report'"/>
                              <div  class="excel-edit-container">
                                  <a v-if="item.editable && item.type!='report' && userMessage" :href="getExcelEditUrl(item)" target="_blank">
                                      设计
                                  </a>
                              </div>
                            </div>

                            <!-- 底部 &ndash;&gt;-->
                            <div class="item-footer">
                                <Tooltip placement="top-start" transfer>
                                    <template slot="content">
                                        <span class="tooltip-footer-font-size">{{item.name}}</span>
                                    </template>
                                    <div class="item-name">
                                        {{ item.name }}
                                    </div>
                                </Tooltip>
                                <div style="margin-left: 12%;" v-if="item.type!='report'">
                                    <a class="opt-show" :href="getExcelViewUrl(item)" target="_blank">
                                        <Tooltip content="预览报表" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-eye-outline" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" v-show="userMessage" @click="setTemplate(item,0)">
                                        <Tooltip content="取消模版" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-star" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" @click="handleCopy(item)">
                                        <Tooltip content="复制报表" placement="top" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
                                    <a class="opt-show" @click="handleShare(item.id)">
                                        <Tooltip content="分享" placement="top">
                                            <i class="ivu-icon ivu-icon-ios-share-alt" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </a>
<#--                                    <a class="opt-show" @click="handleMove(item)">-->
<#--                                      <Tooltip content="移动报表" placement="top" class="tooltip-footer-font-size">-->
<#--                                        <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #bcc9d4"></i>-->
<#--                                      </Tooltip>-->
<#--                                    </a>-->
                                </div>
                                <div v-else>
                                  <a class="opt-show" @click="handleDeleteDictory(item)">
                                    <Tooltip transfer content="删除文件夹" placement="top" class="tooltip-footer-font-size">
                                      <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px"></i>
                                    </Tooltip>
                                  </a>
<#--                                  <a class="opt-show" @click="handleMoveDictory(item)">-->
<#--                                    <Tooltip transfer content="移动文件夹" placement="top" class="tooltip-footer-font-size">-->
<#--                                      <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #bcc9d4"></i>-->
<#--                                    </Tooltip>-->
<#--                                  </a>-->
                                </div>
                                <div v-show="userMessage && item.type!='report'" >
                                    <Upload
                                            :headers="uploadHeader"
                                            :before-upload="handleUpload"
                                            :data="{'id':item.id}"
                                            :action="actionUrl"
                                            :format="['jpg','jpeg','png']"
                                            :on-format-error="handleFormatError"
                                            :on-exceeded-size="handleMaxSize"
                                            :on-success="handleSuccess">
                                        <Tooltip content="上传封面" placement="top-end" class="tooltip-footer-font-size">
                                            <i class="ivu-icon ivu-icon-md-image" style="font-size: 16px"></i>
                                        </Tooltip>
                                    </Upload>
                                </div>
                            </div>
                        </div>
                        <!-- 循环结束 &ndash;&gt;-->
                    </div>
                  <div v-else style="padding: 10px 10px" :style="{'max-height':rightHeight - 125 +'px','overflow-y':'auto'}">
                    <i-table size="small" style="margin-top: 10px"  border :columns="listColumns" :data="dataSource" @on-select="onSelectAll" @on-select-cancel="onSelectCancel" @on-select-all="onSelectAll" @on-select-all-cancel="onSelectAllCancel">
                      <template slot-scope="{ row, index }" slot="action">
                        <template v-if="row.type!='report'">
                          <a v-show="userMessage" class="opt-list-show" :href="getExcelEditUrl(row)" target="_blank">
                            <Tooltip transfer="true" content="编辑" placement="top" class="tooltip-footer-font-size">
                              <i class="ivu-icon ivu-icon-md-create" style="font-size: 16px"></i>
                            </Tooltip>
                          </a>
                          <a class="opt-list-show" :href="getExcelViewUrl(row)" target="_blank">
                            <Tooltip transfer="true" content="预览报表" placement="top" class="tooltip-footer-font-size">
                              <i class="ivu-icon ivu-icon-ios-eye-outline" style="font-size: 16px"></i>
                            </Tooltip>
                          </a>
                          <a class="opt-list-show" v-show="userMessage" @click="setTemplate(row,0)">
                            <Tooltip transfer="true" content="取消模版" placement="top" class="tooltip-footer-font-size">
                              <i class="ivu-icon ivu-icon-ios-star" style="font-size: 16px"></i>
                            </Tooltip>
                          </a>
                          <a class="opt-list-show" @click="handleCopy(row)">
                            <Tooltip transfer="true" content="复制报表" placement="top" class="tooltip-footer-font-size">
                              <i class="ivu-icon ivu-icon-ios-browsers" style="font-size: 16px"></i>
                            </Tooltip>
                          </a>
                          <a class="opt-show" @click="handleShare(row.id)">
                            <Tooltip transfer="true" content="分享" placement="top">
                                <i class="ivu-icon ivu-icon-ios-share-alt" style="font-size: 16px"></i>
                            </Tooltip>
                          </a>
<#--                          <a class="opt-show" @click="handleMove(row)">-->
<#--                            <Tooltip content="移动报表" placement="top" class="tooltip-footer-font-size">-->
<#--                              <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #696969"></i>-->
<#--                            </Tooltip>-->
<#--                          </a>-->
                        </template>
                        <template v-else>
                          <a class="opt-show" @click="handleDeleteDictory(row)">
                            <Tooltip transfer content="删除文件夹" placement="top" class="tooltip-footer-font-size">
                              <i class="ivu-icon ivu-icon-ios-trash" style="font-size: 16px;color: #696969"></i>
                            </Tooltip>
                          </a>
<#--                          <a class="opt-show" @click="handleMoveDictory(row)">-->
<#--                            <Tooltip transfer content="移动文件夹" placement="top" class="tooltip-footer-font-size">-->
<#--                              <i class="ivu-icon ivu-icon-md-move" style="font-size: 16px;color: #696969"></i>-->
<#--                            </Tooltip>-->
<#--                          </a>-->
                        </template>
                      </template>
                    </i-table>
                  </div>
                </tab-pane>
            </Tabs>
        </Layout>
        <#--广告位-->
        <div class="layout-footer"  v-if="!customLogo.enable">
          <div>
<#--            <a class="spacing" @click="openWindow('http://www.jimureport.com/')">积木官网</a>-->
<#--            <Icon class="ivu-icon ivu-icon-logo-github spacing" @click="openWindow('https://github.com/jeecgboot/JimuReport')"></Icon>-->
<#--            <a class="spacing" @click="openWindow('https://help.jeecg.com/jimureport/readme.html')">文档</a>-->
          </div>
<#--          <div style="margin-top: 10px">Copyright &copy;2024 北京敲敲云科技 出品</div>-->
          <j-footer-help right="20px" bottom="30px"/>
        </div>
    </div>
    <#--分享弹窗-->
    <j-jurisdiction ref="jurisdiction"></j-jurisdiction>
    <Modal title="移动到" v-model="moveShow" @on-ok="moveDirectoryOk" @on-cancel="moveDirectoryCancel" :loading="directoryLoading">
      <i-form ref="moveDirectoryRef" :model="directoryData">
        <Form-Item prop="type">
          <j-move-folders ref="selectDirectoryRadioRef" v-model="directoryData.type" :url="treeUrl" @on-change="handleOnChange" :hidden-node-key="hiddenNodeKey">
          </j-move-folders>
        </Form-Item>
      </i-form>
    </Modal>
   <#-- <i-button @click="show">Click me!</i-button>
    <Modal v-model="visible" title="Welcome">Welcome to ViewUI</Modal>-->
</div>
<script>
    var BASE_URL="${base}"+"${customPrePath}";
    var currentPage = new Vue({
        el: '#app',
        data: {
            isCollapsed: false,
            token:'',//token
            tenantId:'',//租户id
            name:'',
            designerObj:{},
            loading:true,
            showEdit:false,
            dataSource:[],
            modalTitle:"",
            page: { //分页参数
                page: 1,
                size: 10,
                total: 0,
            },
            changecode : "",
            changename : "",
            menuitem : "datainfo",
            tabpan : "name1",
            userMessage: false,
            file:null,
            uploadHeader:{},
            actionUrl:"",
            //update-begin---author:wangshuai---date:2024-07-12---for:【issues/2713】列表和视图切换是否可以默认选择成 列表---
            previewModel: window.localStorage.getItem("JmReport-List-Style") || "view",//浏览方式
            //update-end---author:wangshuai---date:2024-07-12---for:【issues/2713】列表和视图切换是否可以默认选择成 列表---
            listColumns: [
                {
                    type: 'selection',
                    width: 60,
                    align: 'center'
                },
            <#--{-->
            <#--  title: '背景图',-->
            <#--  align: 'center',-->
            <#--  key: 'thumb',-->
            <#--  width: 150,-->
            <#--  className: 'table-background',-->
            <#--  render: (h, params) => {-->
            <#--    let _img = ""-->
            <#--    if(!params.row.thumb){-->
            <#--      _img =  "${base}"+"${customPrePath}"+"/jmreport/desreport_/corelib/jiade.jpg"-->
            <#--    }else{-->
            <#--      if(params.row.thumb.indexOf('http')==0){-->
            <#--        _img = params.row.thumb-->
            <#--      }else{-->
            <#--        _img = "${base}"+"${customPrePath}"+"/jmreport/img/"+params.row.thumb-->
            <#--      }-->
            <#--    }-->
            <#--    if(_img){-->
            <#--      return h('img', {-->
            <#--        attrs: {-->
            <#--          src: _img,-->
            <#--          style: 'width: 100px;height: 39px;vertical-align: middle;'-->
            <#--        },-->
            <#--      })-->
            <#--    }else{-->
            <#--      return h("span", '');-->
            <#--    }-->
            <#--  }-->
            <#--},-->
            {
              title: '报表名称',
              key: 'name',
              align: 'left',
              className: 'table-background',
              render:(h, { row, column })=>{
                  return h('span',{
                      on:{
                          click: ()=> currentPage.floderHandleClick(row)
                      }
                  },[
                      h('Icon',{
                          style:{ marginRight: '4px',fontSize: '16px',color: row.type === 'report'?'#ffce45':'#1eae1d'},
                          props: {
                              type: row.type === 'report'?'ios-folder':'md-document',
                          }
                      }),
                      h('span',  row.name)
                  ])
              }
            },
            {
              title: '操作',
              width: 240,
              align: 'center',
              slot: 'action',
              className: 'table-background',
              fixed:'right'
            }  
          ],//列表的列
          exportColumns: [
              {
                  title: '批次编号',
                  key: 'batchNo',
                  align: 'center',
                  className: 'table-background'
              },
              {
                  title: '导出来源',
                  key: 'exportFrom',
                  align: 'center',
                  className: 'table-background',
                  render: (h,params)=>{
                      let channel = "接口"
                      if(params.row.exportFrom==='job'){
                          channel = "定时导出"
                      }
                      return h('div', channel)
                  }
              },
              {
                  title: '来源任务名称',
                  key: 'fromJobName',
                  align: 'center',
                  className: 'table-background'
              },
              {
                  title: '导出渠道',
                  key: 'exportChannel',
                  align: 'center',
                  className: 'table-background',
                  render: (h,params)=>{
                      let channel = "脚本导出"
                      if(params.row.exportChannel==='plugin'){
                          channel = "插件导出"
                      }
                      return h('div', channel)
                  }
              },
              {
                  title: '状态',
                  key: 'status',
                  align: 'center',
                  className: 'table-background',
                  render: (h,params)=>{
                      let status = "导出中"
                      if(params.row.status==='success'){
                          status = "导出成功"
                      }else if(params.row.status==='failed'){
                          status = "导出失败"
                      }
                      return h('div', status)
                  }
              },
              {
                  title: '开始时间',
                  key: 'createTime',
                  align: 'center',
                  className: 'table-background',
                  render: (h,params)=>{
                      return h('div',
                          dayjs(params.row.createTime).format('YYYY-MM-DD HH:mm')
                      )
                  }
              },
              {
                  title: '结束时间',
                  key: 'updateTime',
                  align: 'center',
                  className: 'table-background',
                  render: (h,params)=>{
                      return h('div',
                          dayjs(params.row.createTime).format('YYYY-MM-DD HH:mm')
                      )
                  }
              },
              {
                  title: '操作',
                  width: 240,
                  align: 'center',
                  slot: 'action',
                  className: 'table-background',
                  fixed:'right'
              }
          ],//导出记录的列
          //左侧树的ref
          jLeftCatoryTreeRef: '',
          //移动文件夹的ref
          moveDirectoryRef:'',
          //选择数据单选的ref
          selectDirectoryRadioRef:'',
          //树的请求路径
          treeUrl:api.categoryTreeList,
          moveShow:false,
          //目录的数据
          directoryData:{
             type: '',
             id: ''
          },
          directoryLoading: true,
          //分享记录的ref
          shareLogRef: '',
          //右侧高度
          rightHeight: window.innerHeight - 79,
          //选择文件夹需要隐藏的key
          hiddenNodeKey: '',
          //记录上一次选中的key
          selectKey:'',
          //搜索文本
          searchText:'',
          //共享数据源ref
          sharedSourceRef:'',
          //延迟显示，避免卡顿
          delay:100,
          //定时
          editableTimeOut: null,
          //存放需要移动报表数据的集合
          selectJimureportData: [],
          //共享数据集的标题
          sharedSourceLabel: (h) => {
            return h('div', [
              h('img', {
                 attrs:{
                   src: `${base}${customPrePath}/jmreport/desreport_/images/shared-source-list.png`,
                   width: '14px',
                   height: '14px'
                 },
                style:{
                   marginRight: '2px',
                   position:'relative',
                   top:'2px'
                }
              }),
              h('span', '共享数据集'),
            ])
          },
          getReportLabel: (h)=>{
            return h('span', currentPage.menuitem === 'recycleBin'?'回收站':'报表设计');
          }
        },
        computed: {
            menuitemClasses: function () {
                return [
                    'menu-item',
                    this.isCollapsed ? 'collapsed-menu' : ''
                ]
            }
        },
        mounted:function(){
           this.token = token;
           this.tenantId = tenantId;
            console.log("list_mount--------------",this.token);
           this.uploadHeader = {"X-Access-Token":this.token};
           this.actionUrl=BASE_URL+"/jmreport/putFile";
           this.$nextTick(()=>{
                this.dataSource=[];
                this.userInfo();
            });
            //update-begin---author:wangshuai---date:2024-01-23---for:【QQYUN-8041】 新建报表，列表不刷新---
            var that = this;
            window.addEventListener('message',function(e){
                // 可通过e对象，自行获取相关参数
                var action = e.data.action || '';
                switch(action){
                    case 'refresh':
                        console.log('接受到发送的消息，刷新列表');
                        that.loadData();
                    break;
                }
            })
            //update-end---author:wangshuai---date:2024-01-23---for:【QQYUN-8041】 新建报表，列表不刷新---
            //update-begin---author:chenrui ---date:20240918  for：[TV360X-1235]积木报表默认的扩展实现类必须有，做个默认实现------------
            if(noTokenImpl){
                this.$Message.warning({
                    content: '正在使用默认Token鉴权，正式版请务必自定义实现Token鉴权逻辑！',
                    duration: 5
                });
            }
            //update-end---author:chenrui ---date:20240918  for：[TV360X-1235]积木报表默认的扩展实现类必须有，做个默认实现------------
        },
        methods: {
            handleSizeChange(val){
                this.page.size = val;
                this.loadData();
            },
            handleCurrentChange (val) {
                this.page.page = val;
                this.loadData();
            },
            show: function () {
            },
            //查询用户信息并加载数据
            userInfo: function(){
                var that = this;
                $http.get({
                    url:api.userInfo,
                    data:{
                        token:that.token
                    },
                    success:(result)=>{
                        if (result.message != null && result.message != ""){
                            if (result.message === "admin"){
                                that.userMessage = true;
                            }
                        }
                    },
                    error:(err)=>{
                        that.handleSpinHide();
                    }
                },that)
            },
            //加载数据
            loadData: function(name){
                var that = this;
                if (name != null && name != "" && typeof(name) == 'string') {
                    that.tabpan = name;
                    that.page = {page: 1, size: 10, total: 0,};
                }
                that.dataSource = []
                if(this.searchText && !this.name){
                    that.name = this.searchText
                }
                if(that.menuitem==='exportLog'){
                    $http.get({
                        url: api.getPageAutoExportLog,
                        data: {
                            pageNo: that.page.page,
                            pageSize: that.page.size,
                            batchNo: that.name,
                            token: that.token
                        },
                        success: (result) => {
                            var ls = result.records;
                            that.page.total = result.total
                            if (ls && ls.length > 0) {
                                that.$nextTick(() => {
                                    that.dataSource = JSON.parse(JSON.stringify(ls));
                                });
                            }
                        },
                        error: (err) => {
                            that.handleSpinHide();
                        }
                    }, that)

                }else {
                    //查询报表名称加trim
                    if (that.name) {
                        that.name = that.name.trim();
                    }
                    var url = "";
                    that.dataSource = [];
                    //update-begin---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                    if (that.menuitem != "template") {
                    //update-end---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                        url = api.excelQuery
                    } else {
                        url = api.excelQueryByTemplate
                    }
                    if(that.menuitem === 'recycleBin'){
                        url = api.queryRecycleBin;
                    }
                    $http.get({
                        url: url,
                        data: {
                            pageNo: that.page.page,
                            pageSize: that.page.size,
                            reportType: that.menuitem,
                            name: that.name,
                            token: that.token
                        },
                        success: (result) => {
                            var ls = result.records;
                            that.page.total = result.total
                            if (ls && ls.length > 0) {
                                for (var i = 0; i < ls.length; i++) {
                                    //预览时设置报表打印宽度
                                    let jsonStr = ls[i].jsonStr;
                                    let width;
                                    if (jsonStr) {
                                        jsonStr = JSON.parse(jsonStr);
                                        width = jsonStr.printElWidth || jsonStr.dataRectWidth || 800;
                                        ls[i].printWidth = width;
                                    }
                                    ls[i].editable = false;
                                    let exist = this.selectJimureportData.some(item=> item.id === ls[i].id);
                                    if(exist){
                                        ls[i]['_checked'] = true;
                                        ls[i]['checked'] = true;
                                    }
                                }
                                that.$nextTick(() => {
                                    that.dataSource = JSON.parse(JSON.stringify(ls));
                                });
                            //update-begin---author:wangshuai---date:2024-06-12---for:【TV360X-1167】第三页删了，跳转到第二页，但没查询数据---
                            }else{
                                if(that.page.page>1){
                                    that.page.page = that.page.page - 1;
                                    this.loadData();
                                }
                            //update-end---author:wangshuai---date:2024-06-12---for:【TV360X-1167】第三页删了，跳转到第二页，但没查询数据---
                            }
                        },
                        error: (err) => {
                            that.handleSpinHide();
                        }
                    }, that)
                }
            },
            handleDeleteExportLog: function(item){
                if(!item || !item.id){
                    return;
                }
                $http.confirm({
                    title:'删除记录',
                    content:'是否确认删除?',
                    url:api.deleteExportLog,
                    data:{
                        id:item.id,
                        token:this.token
                    },
                    success:(result)=>{
                        this.loadData();
                    }
                },this);
            },
            /**
             * 下载导出报表事件
             * for [QQYUN-9527]【积木报表】积木报表定时导出报表配置
             * @param row
             */
            handleDownloadExportLog(row){
                if(!row || !row.batchNo){
                    return;
                }
                window.open(api.downloadExportLog(row.batchNo))
            },
            /**
             * 新建报表点击事件
             * for [TV360X-1888]【积木报表】在线填报
             * @param name
             */
            onCreateBtnClick:function(name){
                if(name=='submitForm'){
                    this.createExcel(true)
                }else{
                    this.createExcel(false)
                }
            },
            //新建报表
            createExcel: function(isSubmitForm){
                var that = this;
                $http.post({
                    url:api.saveReport,
                    data:{},
                    contentType:'json',
                    success:(result)=>{
                        //update-begin---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
                        let url = api.index+result.id+"?menuType="+this.menuitem;
                        if(isSubmitForm){
                            url += "&submitForm=1";
                        }
                        window.open(this.splicingToken(url));
                        //update-end---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
                    },
                    error: (err) => {
                        that.handleSpinHide();
                    }
                },that)
            },
            //未使用
            handleEditConfig: function(item){
                window.location.href = api.index+item.id+"?token="+this.token;
            },
            /**
             * 为路径拼接token
             * @param url 需要拼接的路径
             * @return 拼接后的token 
             */
            splicingToken(url){
              if(this.token && "null" != this.token){
                  url = this.splicingUrl("token",this.token,url);
              }
              if(this.tenantId && "null" !== this.tenantId){
                  url = this.splicingUrl("tenantId",this.tenantId,url);
              }
              return url;
            },
            /**
             * 拼接路径
             * @param name
             * @param value
             * @param url
             */
            splicingUrl(name, value, url) {
                if (url.indexOf("?") !== -1) {
                    url = url + "&" + name + "=" + value;
                } else {
                    url = url + "?" + name + "=" + value;
                }
                return url;
            },
            //删除报表
            handleDelete:function(item){
                $http.confirm({
                    title:'删除报表',
                    content:'<p style="line-height:25px;">正在删除报表，是否继续？</p><p style="line-height:25px;">删除后，可从回收站恢复。</p>',
                    url:api.deleteReport,
                    data:{
                        id:item.id,
                        token:this.token
                    },
                    success:(result)=>{
                        this.loadData();
                    }
                },this);
            },
            //复制模版
            handleCopy: function(item){
                $http.confirm({
                    title:'复制报表',
                    content:'是否确认复制?',
                    url:api.reportCopy,
                    method:'get',
                    data:{
                        id:item.id,
                        token:this.token
                    },
                    success:(result)=>{
                        this.loadData();
                    }
                },this);
            },
            handlerViewExcel: function(item){
                console.log(item)
            },
            getExcelEditUrl: function(item){
                //update-begin---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
                return this.splicingToken(api.index+item.id);
                //update-end---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
            },
            getExcelViewUrl: function(item){
                //update-begin---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
                return this.splicingToken(api.view+item.id);
                //update-end---author:wangshuai ---date:20220215  for：[issues/I4SOSH]做完的积木报表，预览生成的访问地址，默认都加了token=null------------
            },
            getLabelText1:function (createElement) {
                return createElement('div',
                    {
                        style:{color:'#fff'}
                    },
                    [
                        createElement('Icon',{props:{type:'ios-checkmark'}}),
                        '模板库'
                    ]
                )
            },
            onMenuSelect:function(name){
                this.selectKey = name;
                this.menuitem = name;
                this.page={page: 1,size: 10,total: 0,};
                this.dataSource=[];
                this.name=""
                this.tabpan = 'name1';
                this.$refs.jLeftCatoryTreeRef.clearSelected();
                if(name === 'sharelog'){
                    setTimeout(()=>{
                        this.$refs.shareLogRef.loadData();
                    },100)
                    return;
                }
                //update-begin---author:wangshuai---date:2024-10-10---for:【TV360X-1971】新需求，共享数据集---
                if(name === 'sharedSource'){
                    setTimeout(()=>{
                        this.$refs.sharedSourceRef.loadData();
                    },100)
                    return;
                }
                //update-end---author:wangshuai---date:2024-10-10---for:【TV360X-1971】新需求，共享数据集---
                this.loadData();
            },
            //报表设计和模板案例点击事件
            tabsClick(name){
               this.name=""
               this.loadData(name) 
            },
            //回车搜索事件
            enterSearchClick(){
                //update-begin---author:wangshuai---date:2024-09-25---for:【TV360X-2127】列表页-搜索---
                if(this.searchText){
                    //update-begin---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                    if(this.menuitem !='template'){
                          this.$refs.jLeftCatoryTreeRef.clearSelected();
                          this.menuitem = '';
                          this.name = '';
                    }
                    //update-end---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                    this.loadData()
                } else {
                    //update-begin---author:wangshuai---date:2024-10-10---for:【TV360X-1971】新需求，共享数据集---
                    if(this.menuitem !='template'){
                      this.loadBySelectKey();
                    }
                    //update-end---author:wangshuai---date:2024-10-10---for:【TV360X-1971】新需求，共享数据集---
                }
                //update-end---author:wangshuai---date:2024-09-25---for:【TV360X-2127】列表页-搜索---
            },
            //设置取消模版
            setTemplate: function(item,arg){
                var content = (arg == 1)?'是否确认设置为模板?':'是否确认取消模板?';
                let title = (arg == 1)?'设为模版':'取消模版'
                $http.confirm({
                    title:title,
                    content:content,
                    url:api.setTemplate,
                    method:'get',
                    data:{
                        id:item.id,
                        template:arg,
                        token:this.token
                    },
                    success:(result)=>{
                        this.loadData();
                    }
                },this);
            },
            handleUpload (file) {
                this.file = file;
                return true;
            },
            handleFormatError (file) {
                this.$Notice.warning({
                    title: '文件格式不正确',
                    desc: '文件 ' + file.name + ' 格式不正确，请上传 jpg 或 png 格式的图片。'
                });
            },
            handleMaxSize (file) {
                this.$Notice.warning({
                    title: '超出文件大小限制',
                    desc: '文件 ' + file.name + ' 太大，不能超过 2M。'
                });
            },
            handleSuccess (res) {
                if (res != null){
                    //update-begin---author:wangshuai---date:2024-11-11---for:【QQYUN-9909】模版上传封面失败之后无提示---
                    if(!res.success){
                        this.$Message.error("文件上传失败，请查看oss/minio/本地上传是否配置正确");
                        return;
                    }
                    //update-end---author:wangshuai---date:2024-11-11---for:【QQYUN-9909】模版上传封面失败之后无提示---
                    this.$Message.success(res.message);
                    this.dataSource.forEach((item,index,array)=>{
                        if (item.id === res.result.id){
                            item.thumb = res.result.thumb;
                        }
                    })
                }
            },
            handleSpinHide(){
                this.$Message.warning("获取信息失败，请查看后台日志");
               /* setTimeout(() => {
                    this.$Spin.hide();
                }, 3000);*/
            },
            //----------导入导出begin----------------------
            handleFileUpload(event) {
                const file = event.target.files[0];
                const formData = new FormData();
                formData.append('file', file);
                formData.append('type', this.menuitem);
                // 处理文件上传操作，例如读取文件内容等
                $http.post({
                    url:api.importReportJson,
                    contentType: "multipart/form-data",
                    data:formData,
                    success:(result)=>{
                        console.log(result);
                        this.$Message.success(result);
                        this.loadData()
                        this.$refs.fileInput.value = null;
                    },
                    error:(err)=>{
                        console.error(err);
                        this.$Message.error(err);
                    }
                });
            },
            uploadFile(event) {
                const input = document.querySelector("#fileInput");
                input?.click();
            },
            //----------导入导出end----------------------
            //分享按钮点击事件
            handleShare(id){
                $http.get({
                    url:api.queryJurisdiction,
                    data:{reportId:id},
                    success:(result)=>{
                      if(result){
                          if(result.status=='0'){
                              let protocol = window.location.protocol;
                              let host = window.location.host;
                              //update-begin---author:wangshuai ---date:20221118  for：[issues/1383]yml中设置了项目前缀，分享链接地址有误------------
                              let url = protocol+"//"+host+BASE_URL;
                              //update-end---author:wangshuai ---date:20221118  for：[issues/1383]yml中设置了项目前缀，分享链接地址有误------------
                              result.previewUrl = url+result.previewUrl;
                              this.$refs.jurisdiction.jurisdictionData = result;
                              this.$refs.jurisdiction.shareUrlModal = true
                          }else{
                              //update-begin---author:wangshuai ---date:20220315  for：[issues/I4WWKE]分享链接的预览密码能否忽略------------
                              //兼容老数据没有是否显示密码的情况下;
                              //previewLockStatus 密码锁状态(0不存在密码锁，1存在密码锁);原来取消分享后的默认应该是1
                              if(!result.previewLockStatus){
                                result.previewLockStatus = "1"
                              }
                              //update-end---author:wangshuai ---date:20220315  for：[issues/I4WWKE]分享链接的预览密码能否忽略------------
                              this.$refs.jurisdiction.jurisdictionData = result;
                              this.$refs.jurisdiction.shareModal = true
                          }
                      }else{
                          this.$refs.jurisdiction.jurisdictionData.reportId=id
                          this.$refs.jurisdiction.shareModal = true
                      }
                    }
                })
            },
            // 获取缩略图的预览地址
            getThumbSrc(item){
                if(!item.thumb){
                    return "${base}"+"${customPrePath}"+"/jmreport/desreport_/corelib/jiade.jpg"
                }else{
                    if(item.thumb.indexOf('http')==0){
                        return item.thumb
                    }else{
                        return "${base}"+"${customPrePath}"+JM_VIEW_IMG_URL+"/"+item.thumb
                    }
                }
            },
            /**
             * 真实删除
             * @param item
             */
            handleRealDelete(item){
                var that = this;
                let url = item.type === 'report'? api.completelyDeleteById: api.deleteReportById;
                //update-begin---author:wangshuai---date:2024-12-17---for:【QQYUN-10420】文件夹删除逻辑:5、彻底删除文件的时候，提醒文件夹下面有几个大屏---
                //删除文件夹
                if(item.type === 'report'){
                  $http.get({
                    url:api.queryReportCount,
                    data:{ categoryId: item.id },
                    success:(result)=>{
                      if(result && result>0){
                        this.deleteReportOrFolder(url, item, '当前文件夹下存在'+ result +"个报表。确定删除当前文件夹吗，删除之后无法恢复？")
                      }else{
                        this.deleteReportOrFolder(url, item, "确定要彻底删除吗，删除之后无法恢复？")
                      }
                    }
                  })
                }else{
                  this.deleteReportOrFolder(url, item, "确定要彻底删除吗，删除之后无法恢复？")
                }
                //update-end---author:wangshuai---date:2024-12-17---for:【QQYUN-10420】文件夹删除逻辑：5、彻底删除文件的时候，提醒文件夹下面有几个大屏---
            },
            /**
             * 删除文件夹和报表
             */
            deleteReportOrFolder(url, item, content){
              let that = this;
              this.$Modal.confirm({
                title: "彻底删除",
                content: content,
                closable: true,
                onOk: (res) => {
                  $http.del({
                    url: url,
                    data: {
                      id: item.id
                    },
                    success:(res)=>{
                      that.loadData();
                    }
                  })
                },
              });
            },
            /**
             * 撤回
             * @param item
             */
            handleReduction(item){
                var that = this;
                let url = item.type === 'report'? api.reductionById: api.revertReportById;
                $http.post({
                    contentType:'json',
                    url: url,
                    data: {
                        id: item.id
                    },
                    success:(res)=>{
                        //update-begin---author:wangshuai---date:2024-11-01---for:【TV360X-3081】删除文件夹里唯一的文件后，再恢复该文件会多出来一个空白文件夹---
                        if(item.type === 'report'){
                          this.$refs.jLeftCatoryTreeRef.clearSelected();
                          that.$refs.jLeftCatoryTreeRef.restoreChildren(res);
                        }
                        //update-end---author:wangshuai---date:2024-11-01---for:【TV360X-3081】删除文件夹里唯一的文件后，再恢复该文件会多出来一个空白文件夹---
                        that.loadData();
                    }
                })
            },
            /**
             * 清空回收站
             */
            clearRecycleBin() {
                let that = this;
                this.$Modal.confirm({
                    title: '提示',
                    content: '是否确认全部清空，清空后无法还原?',
                    onOk: () => {
                        $http.del({
                            url: api.clearRecycleBin,
                            success: (res) => {
                                that.$Message.success("清空回收站成功！");
                                this.page.page = 1;
                                that.loadData();
                            }
                        })
                    }
                });
            },
            listStyleChange(value){
                //存缓存下次的时候直接拿，没有还是view视图风格
                window.localStorage.setItem("JmReport-List-Style", value);
            },
            handleTypeChange(type){
                this.selectKey = type;
                this.menuitem = type;
                this.page={ page: 1,size: 10,total: 0 };
                this.selectJimureportData = [];
                this.loadData();
            },
            /**
             * 移动图标点击事件
             */
            handleMove(item){
                this.$refs['moveDirectoryRef'].resetFields();
                this.directoryData.id = item.id;
                this.directoryData.type = "";
                this.hiddenNodeKey = "";
                this.moveShow = true;
                setTimeout(()=>{
                    this.$refs.selectDirectoryRadioRef.loadTreeRoot();
                },100)
            },
            /**
             * 移动确定事件
             */
            moveDirectoryOk(){
                let that = this;
                if(!that.directoryData.type){
                    that.$Message.warning('请选择文件夹！');
                    that.directoryLoading = false;
                    return;
                }
                that.directoryLoading = true;
                this.$refs['moveDirectoryRef'].validate((valid) => {
                    if (valid) {
                        //update-begin---author:wangshuai---date:2024-09-19---for:【TV360X-2207】列表优化，点击左侧树右侧可以显示子级的文件夹--
                        let url = api.updateJmTypeByCategoryId;
                        let params = JSON.stringify(this.directoryData);
                        if(that.hiddenNodeKey){
                            url =  api.editCategoryTree;
                            params = JSON.stringify({ id: this.directoryData.id, parentId: this.directoryData.type });
                        }
                        //update-begin---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                        if(that.selectJimureportData && this.selectJimureportData.length>0){
                            url =  api.batchMoveFilesAndFolder;
                            params = JSON.stringify({ jimuReportList: this.selectJimureportData, toParentId: this.directoryData.type, formParentId: this.menuitem });
                        }
                        //update-end---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                        $http.post({
                          url: url,
                          data: params,
                        //update-end---author:wangshuai---date:2024-09-19---for:【TV360X-2207】列表优化，点击左侧树右侧可以显示子级的文件夹---
                          contentType: 'json',
                          success: (result) => {
                              if(that.hiddenNodeKey){
                                  this.$refs['jLeftCatoryTreeRef'].moveChildren(result,this.menuitem,null);
                              }
                              //update-begin---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                              if(that.selectJimureportData && this.selectJimureportData.length>0){
                                 for (const data of that.selectJimureportData) {
                                     data.parentId = that.directoryData.type;
                                     if(data.type === 'report' && data.id!=data.parentId){
                                         that.$refs['jLeftCatoryTreeRef'].moveChildren(data,that.menuitem,null);
                                     }
                                 }
                                 that.selectJimureportData = [];   
                              }
                              //update-end---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                              that.loadData();
                              that.moveDirectoryCancel();
                          },
                      })
                  } else {
                      setTimeout(() => {
                          that.directoryLoading = false
                          that.$nextTick(() => {
                              that.directoryLoading = true
                          })
                      }, 100)
                      this.moveShow = true;
                  }
              })
            },
            /**
             * 移动文件夹取消事件
             */
            moveDirectoryCancel(){
                this.$refs.selectDirectoryRadioRef.clearShowValue();
                this.hiddenNodeKey = "";
                this.moveShow = false;
            },
            /**
             * 树值改变事件
             */
            handleOnChange(value){
                this.directoryData.type = value;
            },
            /**
             * 文件夹点击事件
             */
            floderHandleClick(item){
                if(item.type ==='report'){
                    this.$refs['jLeftCatoryTreeRef'].checkById(this.menuitem,item.id);
                }
            },
            /**
             * 删除文件夹
             * 
             * @param item
             */
            handleDeleteDictory(item){
                let that = this;
                this.$Modal.confirm({
                    title: '温馨提示',
                    content: '确定删除当前文件夹吗？',
                    closable: true,
                    onOk: () => {
                        $http.del({
                            contentType: 'json',
                            url: api.deleteCategoryTree,
                            data: {id: item.id},
                            success: (result) => {
                                //update-begin---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                                that.$refs['jLeftCatoryTreeRef'].deleteChildren(result, null, false);
                                //update-end---author:wangshuai---date:2024-10-14---for:【TV360X-2644】列表页面增加批量移动文件夹功能---
                                this.loadData();
                            }
                        });
                    }
                });
            },
            /**
             * 移动文件夹
             * @param item
             */
            handleMoveDictory(item){
                this.hiddenNodeKey = item.id;
                this.directoryData.id = item.id;
                this.directoryData.type = "";
                this.moveShow = true;
                setTimeout(()=>{
                    this.$refs.selectDirectoryRadioRef.loadTreeRoot();
                },100)
            },
            /**
             * 打开新窗口
             */
            openWindow(url){
                window.open(url,"_blank");
            },
            /**
             * 搜索报名名称值改变事件
             * [TV360X-2127] 列表页-搜索
             */
            searchReportNameChange(e){
                //值为空，恢复到上一个选中
                if(!e.target.value){
                    this.name = '';
                    this.loadBySelectKey();
                }
            },
            /**
             * 根据选中的key加载列表数据(根据不同的类型刷新表格)
             */
            loadBySelectKey(){
                this.menuitem = this.selectKey;
                //update-begin---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                if(this.selectKey !== 'recycleBin' && this.selectKey !== 'exportLog' && this.selectKey !== 'sharelog' && this.selectKey !='sharedSource' && this.selectKey !='template'){
                //update-end---author:wangshuai---date:2024-10-31---for:【TV360X-2780】模板案例单独拆出去 不走文件夹了---
                    this.$refs.jLeftCatoryTreeRef.selectedByKey(this.selectKey);
                }
                if(this.selectKey === 'sharelog'){
                    setTimeout(()=>{
                        this.$refs.shareLogRef.loadData();
                    },100)
                    return;
                }
                if(this.selectKey === 'sharedSource'){
                    setTimeout(()=>{
                        this.$refs.sharedSourceRef.loadData();
                    },100)
                    return;
                }    
                this.loadData();
            },
            /**
             * 鼠标移入的事件
             * @param item
             */
            handleMouseEnter(item){
                item.editable= false;
                this.editableTimeOut = setTimeout(() => {
                   item.editable= true;
                }, this.delay);
            },
            /**
             * 鼠标移出的事件
             * @param item
             */
            handleMouseLeave(item) {
                clearTimeout(this.editableTimeOut);
                item.editable = false;
            },
            //======================================== begin【TV360X-2644】列表页面增加批量移动文件夹功能 =========================================
            /**
             * 选中事件
             *
             * @param select
             * @param item
             */
            handleCheckBox(select,item){
                if(select){
                    this.selectJimureportData.push({
                        id:item.id,
                        type: item.type,
                        name: item.name,
                    })
                } else {
                    this.selectJimureportData = this.selectJimureportData.filter((report)=> report.id != item.id);
                }
            },
            /**
             * 批量移动文件的点击事件
             */
            batchMoveClick(){
                this.moveShow = true;
                setTimeout(()=>{
                    this.$refs.selectDirectoryRadioRef.loadTreeRoot();
                },100)
            },
            //全选触发
            onSelectAll(selection) {
                // 去重之前的 选中后合并的数组
                let defSelectData = [...selection]
                for (let val of defSelectData) {
                    if (!this.selectJimureportData.some(item => item.id === val.id)) {
                        this.selectJimureportData.push(val)
                    }
                }
            },
            //取消选中 时触发
            onSelectCancel(selection, row) {
                let result = this.selectJimureportData.findIndex((el) => {
                    return el.id === row.id
                })
                this.selectJimureportData.splice(result, 1)
            },
            // 取消全选 触发
            onSelectAllCancel() {
                this.selectJimureportData = this.selectJimureportData.filter(item => {
                    return this.dataSource.every(el => {
                        return item.id !== el.id
                    })
                })
            },
            //======================================== end【TV360X-2644】列表页面增加批量移动文件夹功能 =========================================
        }
    })
</script>
 <#include "./common/tj.ftl">
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/cdn/vue/md5.min.js?${CACHE_VERSION}"></script>
<script type="text/javascript" src="${base}${customPrePath}/jmreport/desreport_/js/biz/SignMd5Util.js?${CACHE_VERSION}"></script>
</body>
</html>
