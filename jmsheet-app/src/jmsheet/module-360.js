var i = require("./module-174.js").retrieveRawValue;
exports.getDefaultLabel = function(t, e) {
    var n = t.mapDimension("defaultedLabel", !0), r = n.length;
    if (1 === r) return i(t, e, n[0]);
    if (r) {
        for(var a = [], o = 0; o < n.length; o++){
            var s = i(t, e, n[o]);
            a.push(s);
        }
        return a.join(" ");
    }
};
