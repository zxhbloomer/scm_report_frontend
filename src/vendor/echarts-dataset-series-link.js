import * as i from "./zrender-util.js";
var r = i.each, a = "\0__link_datas", o = "\0__link_mainData";
function s(t, e) {
    if ((r = this)[o] === r) {
        var n = i.extend({}, this[a]);
        n[this.dataType] = e;
        A(e, n, t);
    } else h(e, this.dataType, this[o], t);
    var r;
    return e;
}
function l(t, e) {
    return t.struct && t.struct.update(this), e;
}
function c(t, e) {
    return r(e[a], function(n, i) {
        n !== e && h(n.cloneShallow(), i, e, t);
    }), e;
}
function u(t) {
    var e = this[o];
    return null == t || null == e ? e : e[a][t];
}
function A(t, e, n) {
    t[a] = {};
    r(e, function(e, i) {
        h(e, i, t, n);
    });
}
function h(t, e, n, i) {
    n[a][e] = t;
    t[o] = n;
    t.dataType = e;
    i.struct && (t[i.structAttr] = i.struct, i.struct[i.datasAttr[e]] = t);
    t.getLinkedData = u;
}
var d = function(t) {
    var e = t.mainData, n = t.datas;
    n || (n = {
        main: e
    }, t.datasAttr = {
        main: "data"
    });
    t.datas = t.mainData = null;
    A(e, n, t);
    r(n, function(n) {
        r(e.TRANSFERABLE_METHODS, function(e) {
            n.wrapMethod(e, i.curry(s, t));
        });
    });
    e.wrapMethod("cloneShallow", i.curry(c, t));
    r(e.CHANGABLE_METHODS, function(n) {
        e.wrapMethod(n, i.curry(l, t));
    });
    i.assert(n[e.dataType] === e);
};
export default d;
