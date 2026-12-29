'use strict';
const exported = require('../vendor/zrender-bezier-curve-math.js');
module.exports = {
    cubicAt: exported.cubicAt,
    cubicDerivativeAt: exported.cubicDerivativeAt,
    cubicRootAt: exported.cubicRootAt,
    cubicExtrema: exported.cubicExtrema,
    cubicSubdivide: exported.cubicSubdivide,
    cubicProjectPoint: exported.cubicProjectPoint,
    quadraticAt: exported.quadraticAt,
    quadraticDerivativeAt: exported.quadraticDerivativeAt,
    quadraticRootAt: exported.quadraticRootAt,
    quadraticExtremum: exported.quadraticExtremum,
    quadraticSubdivide: exported.quadraticSubdivide,
    quadraticProjectPoint: exported.quadraticProjectPoint
};
