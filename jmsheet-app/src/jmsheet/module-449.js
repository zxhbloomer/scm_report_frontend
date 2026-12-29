'use strict';
// npm core-js 3.52.0 内部 FIFO 队列代理：供旧 Promise 调度模块保留 add/get 接口。
// 约束：core-js internals 非公开 API；升级依赖时需核对路径及队列契约。
module.exports = require('core-js/internals/queue');
