export const eachAfter = function(t, e, n) {
    for(var i, r = [
        t
    ], a = []; i = r.pop();)if (a.push(i), i.isExpand) {
        var o = i.children;
        if (o.length) for(var s = 0; s < o.length; s++)r.push(o[s]);
    }
    for(; i = a.pop();)e(i, n);
};
export const eachBefore = function(t, e) {
    for(var n, i = [
        t
    ]; n = i.pop();)if (e(n), n.isExpand) {
        var r = n.children;
        if (r.length) for(var a = r.length - 1; a >= 0; a--)i.push(r[a]);
    }
};
