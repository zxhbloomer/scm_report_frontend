import i from "./zrender-segment-winding-contribution.js";
var r = 1e-8;
function a(t, e) {
    return Math.abs(t - e) < r;
}
export const contain = function(t, e, n) {
    var r = 0, o = t[0];
    if (!o) return !1;
    for(var s = 1; s < t.length; s++){
        var l = t[s];
        r += i(o[0], o[1], l[0], l[1], e, n);
        o = l;
    }
    var c = t[0];
    return a(o[0], c[0]) && a(o[1], c[1]) || (r += i(o[0], o[1], c[0], c[1], e, n)), 0 !== r;
};
