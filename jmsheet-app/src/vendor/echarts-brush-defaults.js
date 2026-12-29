import * as i from "./zrender-util.js";
var r = [
    "rect",
    "polygon",
    "keep",
    "clear"
];
export default function(t, e) {
    var n = t && t.brush;
    if (i.isArray(n) || (n = n ? [
        n
    ] : []), n.length) {
        var a = [];
        i.each(n, function(t) {
            var e = t.hasOwnProperty("toolbox") ? t.toolbox : [];
            e instanceof Array && (a = a.concat(e));
        });
        var o = t && t.toolbox;
        i.isArray(o) && (o = o[0]);
        o || (o = {
            feature: {}
        }, t.toolbox = [
            o
        ]);
        var s, l, c = o.feature || (o.feature = {}), u = c.brush || (c.brush = {}), A = u.type || (u.type = []);
        A.push.apply(A, a);
        s = A;
        l = {};
        i.each(s, function(t) {
            l[t] = 1;
        });
        s.length = 0;
        i.each(l, function(t, e) {
            s.push(e);
        });
        e && !A.length && A.push.apply(A, r);
    }
};
