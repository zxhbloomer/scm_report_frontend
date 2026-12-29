var i = require("./module-200.js"), r = require("./module-104.js"), a = require("./module-3.js"), o = a.extend, s = a.isArray;
module.exports = function(t, e, n) {
    e = s(e) && {
        coordDimensions: e
    } || o({}, e);
    var a = t.getSource(), l = i(a, e), c = new r(l, t);
    return c.initData(a, n), c;
};
