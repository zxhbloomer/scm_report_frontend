'use strict';
const exported = require('../vendor/zrender-text-render.js');
module.exports = {
    normalizeTextStyle: exported.normalizeTextStyle,
    renderText: exported.renderText,
    getBoxPosition: exported.getBoxPosition,
    getStroke: exported.getStroke,
    getFill: exported.getFill,
    parsePercent: exported.parsePercent,
    needDrawText: exported.needDrawText
};
