import * as i from "./echarts-barcode-code128-constants.js";
var r = function(t) {
    return t.match(new RegExp("^" + i.A_CHARS + "*"))[0].length;
}, a = function(t) {
    return t.match(new RegExp("^" + i.B_CHARS + "*"))[0].length;
}, o = function(t) {
    return t.match(new RegExp("^" + i.C_CHARS + "*"))[0];
};
function s(t, e) {
    var n = e ? i.A_CHARS : i.B_CHARS, r = t.match(new RegExp("^(" + n + "+?)(([0-9]{2}){2,})([^0-9]|$)"));
    if (r) return r[1] + String.fromCharCode(204) + l(t.substring(r[1].length));
    var a = t.match(new RegExp("^" + n + "+"))[0];
    return a.length === t.length ? t : a + String.fromCharCode(e ? 205 : 206) + s(t.substring(a.length), !e);
}
function l(t) {
    var e = o(t), n = e.length;
    if (n === t.length) return t;
    t = t.substring(n);
    var i = r(t) >= a(t);
    return e + String.fromCharCode(i ? 206 : 205) + s(t, i);
}
export default function(t) {
    var e = void 0;
    if (o(t).length >= 2) e = i.C_START_CHAR + l(t);
    else {
        var n = r(t) > a(t);
        e = (n ? i.A_START_CHAR : i.B_START_CHAR) + s(t, n);
    }
    return e.replace(/[\xCD\xCE]([^])[\xCD\xCE]/, function(t, e) {
        return String.fromCharCode(203) + e;
    });
};
