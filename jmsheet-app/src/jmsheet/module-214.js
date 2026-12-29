'use strict';

// npm JsBarcode 直接代理：保留旧入口可调用导出，供打印流程的隐藏图片渲染使用。
// 新版本额外支持 CODE93；历史入口对它的 TypeError 不属于本应用的业务约定。
module.exports = require('jsbarcode');
