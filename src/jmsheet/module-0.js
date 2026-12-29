// 兼容桥：旧聚合模块仍按 module-0 的导出名取基类，实际实现已归位到 component/element.js。
"use strict";
const { Element, createElement } = require("../component/element.js");
exports.a = Element;
exports.b = createElement;
