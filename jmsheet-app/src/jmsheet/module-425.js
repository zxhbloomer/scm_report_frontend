module.exports = function(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
