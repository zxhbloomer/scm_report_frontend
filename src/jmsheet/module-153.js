// 原生注册表兼容桥：旧模块仅导出 register/get。
const registry = require('../core/component-registry.js');
exports.register = registry.register;
exports.get = registry.get;
