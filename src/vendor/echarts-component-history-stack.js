import * as util542 from "./zrender-util.js";
var i = util542.each, r = "\0_ec_hist_store";
function a(t) {
    var e = t[r];
    return e || (e = t[r] = [
        {}
    ]), e;
}
export const push = function(t, e) {
    var n = a(t);
    i(e, function(e, i) {
        for(var r = n.length - 1; r >= 0; r--){
            if (n[r][i]) break;
        }
        if (r < 0) {
            var a = t.queryComponents({
                mainType: "dataZoom",
                subType: "select",
                id: i
            })[0];
            if (a) {
                var o = a.getPercentRange();
                n[0][i] = {
                    dataZoomId: i,
                    start: o[0],
                    end: o[1]
                };
            }
        }
    });
    n.push(e);
};
export const pop = function(t) {
    var e = a(t), n = e[e.length - 1];
    e.length > 1 && e.pop();
    var r = {};
    return i(n, function(t, n) {
        for(var i = e.length - 1; i >= 0; i--){
            if (t = e[i][n]) {
                r[n] = t;
                break;
            }
        }
    }), r;
};
export const clear = function(t) {
    t[r] = null;
};
export const count = function(t) {
    return a(t).length;
};
