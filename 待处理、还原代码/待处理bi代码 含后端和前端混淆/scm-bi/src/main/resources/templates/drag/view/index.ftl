<#--<#assign base = springMacroRequestContext.getContextUrl("")>-->
<#assign CACHE_VERSION = "v=1736410734.10">
<!DOCTYPE html>
<html lang="">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <base href="${base}${customPrePath}/" />
  <#--  <link rel="icon" href="${base}/drag/favicon.ico">-->
    <link rel="shortcut icon" href="drag/list/core/img/logo.png?${CACHE_VERSION}" type="image/x-ico">
    <title>积木报表 BI工作台—免费数据可视化</title>
    <link href="drag/lib/css/chunk-vendors.css?${CACHE_VERSION}" rel="preload" as="style">
    <link href="drag/lib/css/index.css?${CACHE_VERSION}" rel="preload" as="style">
    <link href="drag/lib/js/chunk-vendors.chunk.js?${CACHE_VERSION}" rel="preload" as="script">
    <link href="drag/lib/js/index.js?${CACHE_VERSION}" rel="preload" as="script">
    <link href="drag/lib/css/chunk-vendors.css?${CACHE_VERSION}" rel="stylesheet">
    <link href="drag/lib/css/index.css?${CACHE_VERSION}" rel="stylesheet">
    <script>
        /*通用配置*/
        window._CONFIG = {
            compName:'${compName!''}',
            //update-begin-author:liusq---date:2024-12-18--for: issues/3208接口地址丢失问题
            domianURL: window.location.origin +'${base!''}'+'${customPrePath!''}',
            //update-end-author:liusq---date:2024-12-18--for: issues/3208接口地址丢失问题
            token:'${token!''}',
            pageId:'${pageId!''}',
            signatureSecret:'${signatureSecret!''}',
            previewLock:'${previewLock!''}',
            dataSourceSafe: '${dataSourceSafe!'true'}'
        }
    </script>
</head>
<body>
<noscript>
    <strong>We're sorry but jeecg-drag-design doesn't work properly without JavaScript enabled. Please enable it to continue.</strong>
</noscript>
<div id="app"></div>
<script src="drag/lib/js/chunk-vendors.chunk.js?${CACHE_VERSION}"></script>
<script src="drag/lib/js/index.js?${CACHE_VERSION}"></script>
<#include "../list/common/tj.ftl">
</body>
</html>
