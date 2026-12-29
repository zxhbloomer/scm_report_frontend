/**
 * @file dayjs customParseFormat 插件第三方代理（旧 Webpack 模块入口）
 * @module 607
 * @package dayjs/plugin/customParseFormat
 * @status 已从内嵌 vendor 文件改为 npm 依赖转发；由 core/format.js 注册到 dayjs。
 */
'use strict';

const exported = require('dayjs/plugin/customParseFormat');

// 插件的 CommonJS 包可能将可调用函数挂在 default 属性上。
module.exports = exported.default || exported;