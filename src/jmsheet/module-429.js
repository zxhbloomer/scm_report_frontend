'use strict';
const exported = require('../vendor/xss-default-whitelist.js');
module.exports = {
    whiteList: exported.whiteList,
    getDefaultWhiteList: exported.getDefaultWhiteList,
    onAttr: exported.onAttr,
    onIgnoreAttr: exported.onIgnoreAttr,
    safeAttrValue: exported.safeAttrValue,
};
