// 空组件占位兼容桥：保留旧模块的 __esModule 与 default 导出形状。
Object.defineProperty(exports, '__esModule', { value: true });
const component = require('../component/StepSize.js');
exports.default = component.default || component;
