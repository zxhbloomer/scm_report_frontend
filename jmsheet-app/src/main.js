// 先挂载从旧内核提取的 SVG 雪碧图，再启动原表格与中文语言包。
const svgIcons = require.context('./icons', false, /\.svg$/);
svgIcons.keys().map(svgIcons);
// 独立入口：先向旧内核提供宿主 Vue，再安装原有全局接口并注册中文语言包。
const Vue = require('vue');
window.Vue = Vue.default || Vue;
require('./jmsheet/entry.js');
require('./locale/zh-cn.js');
// 已归位 SFC 的 27 个作用域样式随组件打包；入口只加载 base/global 与尚未配对的 13 个作用域。
require('./styles/split-index.css');
