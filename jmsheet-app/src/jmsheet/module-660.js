'use strict';
// npm core-js 3.52.0 内部 DOM 可迭代集合标志表兼容代理。
// 旧包只为 31 个历史集合安装原型行为；新版表新增轨道列表会改变宿主原型。
// 仅透传旧列表并保留原顺序；升级 core-js 时须复核键项、类型与标志值。
const installedFlags = require('core-js/internals/dom-iterables');
const historicalNames = [
  'CSSRuleList', 'CSSStyleDeclaration', 'CSSValueList', 'ClientRectList',
  'DOMRectList', 'DOMStringList', 'DOMTokenList', 'DataTransferItemList',
  'FileList', 'HTMLAllCollection', 'HTMLCollection', 'HTMLFormElement',
  'HTMLSelectElement', 'MediaList', 'MimeTypeArray', 'NamedNodeMap',
  'NodeList', 'PaintRequestList', 'Plugin', 'PluginArray',
  'SVGLengthList', 'SVGNumberList', 'SVGPathSegList', 'SVGPointList',
  'SVGStringList', 'SVGTransformList', 'SourceBufferList', 'StyleSheetList',
  'TextTrackCueList', 'TextTrackList', 'TouchList',
];
const historicalFlags = {};
for (const name of historicalNames) {
  if (!Object.prototype.hasOwnProperty.call(installedFlags, name) || typeof installedFlags[name] !== 'number') {
    throw new TypeError(`DOM 可迭代集合标志表缺少历史项：${name}`);
  }
  historicalFlags[name] = installedFlags[name];
}
module.exports = historicalFlags;
