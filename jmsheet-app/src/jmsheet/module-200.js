var i = require("./module-503.js");
module.exports = function(t, e) {
    return i((e = e || {}).coordDimensions || [], t, {
        dimsDef: e.dimensionsDefine || t.dimensionsDefine,
        encodeDef: e.encodeDefine || t.encodeDefine,
        dimCount: e.dimensionsCount,
        encodeDefaulter: e.encodeDefaulter,
        generateCoord: e.generateCoord,
        generateCoordCount: e.generateCoordCount
    });
};
