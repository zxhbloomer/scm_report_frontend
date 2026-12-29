import * as i from "./zrender-util.js";
var r = "--\x3e", a = function(t) {
    return t.get("autoCurveness") || null;
}, o = function(t, e) {
    var n = a(t), r = 20, o = [];
    if ("number" == typeof n) r = n;
    else if (i.isArray(n)) return void (t.__curvenessList = n);
    e > r && (r = e);
    var s = r % 2 ? r + 2 : r + 3;
    o = [];
    for(var l = 0; l < s; l++)o.push((l % 2 ? l + 1 : l) / 10 * (l % 2 ? -1 : 1));
    t.__curvenessList = o;
}, s = function(t, e, n) {
    var i = [
        t.id,
        t.dataIndex
    ].join("."), a = [
        e.id,
        e.dataIndex
    ].join(".");
    return [
        n.uid,
        i,
        a
    ].join(r);
}, l = function(t) {
    var e = t.split(r);
    return [
        e[0],
        e[2],
        e[1]
    ].join(r);
}, c = function(t, e) {
    var n = e.__edgeMap;
    return n[t] ? n[t].length : 0;
};
export const initCurvenessList = function(t) {
    a(t) && (t.__curvenessList = [], t.__edgeMap = {}, o(t));
};
export const createEdgeMapForCurveness = function(t, e, n, i) {
    if (a(n)) {
        var r = s(t, e, n), o = n.__edgeMap, c = o[l(r)];
        o[r] && !c ? o[r].isForward = !0 : c && o[r] && (c.isForward = !0, o[r].isForward = !1);
        o[r] = o[r] || [];
        o[r].push(i);
    }
};
export const getCurvenessForEdge = function(t, e, n, r) {
    var u = a(e), A = i.isArray(u);
    if (!u) return null;
    var h = function(t, e) {
        var n = s(t.node1, t.node2, e);
        return e.__edgeMap[n];
    }(t, e);
    if (!h) return null;
    for(var d = -1, f = 0; f < h.length; f++)if (h[f] === n) {
        d = f;
        break;
    }
    var p = function(t, e) {
        return c(s(t.node1, t.node2, e), e) + c(s(t.node2, t.node1, e), e);
    }(t, e);
    o(e, p);
    t.lineStyle = t.lineStyle || {};
    var g = s(t.node1, t.node2, e), v = e.__curvenessList, m = A || p % 2 ? 0 : 1;
    if (h.isForward) return v[m + d];
    var y = l(g), w = c(y, e), b = v[d + w + m];
    return r ? A ? u && 0 === u[0] ? (w + m) % 2 ? b : -b : ((w % 2 ? 0 : 1) + m) % 2 ? b : -b : (w + m) % 2 ? b : -b : v[d + w + m];
};
