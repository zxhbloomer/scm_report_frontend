'use strict';
const exported = require('../vendor/zrender-color-util.js');
module.exports = {
    parse: exported.parse,
    lift: exported.lift,
    toHex: exported.toHex,
    fastLerp: exported.fastLerp,
    fastMapToColor: exported.fastMapToColor,
    lerp: exported.lerp,
    mapToColor: exported.mapToColor,
    modifyHSL: exported.modifyHSL,
    modifyAlpha: exported.modifyAlpha,
    stringify: exported.stringify
};
