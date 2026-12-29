/**
 * @file dayjs 核心库第三方代理（旧 Webpack 模块入口）
 * @module 156
 * @package dayjs
 * @status 已从内嵌 vendor 文件改为 npm 依赖转发；保留旧模块 ID 供内核互操作。
 */
'use strict';

const exported = require('dayjs');

// 兼容旧 Webpack 的 ES 模块默认导出读取方式。
module.exports = exported.default || exported;