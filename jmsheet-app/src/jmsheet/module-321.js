// 原生 SFC 兼容桥：旧 JUserModal 导出名为 a。
const component = require('../component/JUserModal.vue');
exports.a = component.default || component;
