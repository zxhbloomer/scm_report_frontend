import * as i from "./echarts-barcode-constants.js";
var exported = function(t, e, n) {
    var r = t.split("").map(function(t, n) {
        return i.BINARIES[e[n]];
    }).map(function(e, n) {
        return e ? e[t[n]] : "";
    });
    if (n) {
        var a = t.length - 1;
        r = r.map(function(t, e) {
            return e < a ? t + n : t;
        });
    }
    return r.join("");
};

export default exported;
