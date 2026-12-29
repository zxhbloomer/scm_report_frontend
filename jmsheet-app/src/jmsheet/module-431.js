'use strict';
const exported = require('../vendor/xss-html-tag-parser.js');
module.exports = {
    parseTag: exported.parseTag,
    parseAttr: exported.parseAttr
};
