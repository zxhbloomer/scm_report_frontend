import * as i from "./zrender-util.js";
var r = i.createHashMap, a = i.isObject, o = i.map;
function s(t) {
    this.categories = t.categories || [];
    this._needCollect = t.needCollect;
    this._deduplication = t.deduplication;
    this._map;
}
s.createByAxisModel = function(t) {
    var e = t.option, n = e.data, i = n && o(n, u);
    return new s({
        categories: i,
        needCollect: !i,
        deduplication: !1 !== e.dedplication
    });
};
var l = s.prototype;
function c(t) {
    return t._map || (t._map = r(t.categories));
}
function u(t) {
    return a(t) && null != t.value ? t.value : t + "";
}
l.getOrdinal = function(t) {
    return c(this).get(t);
};
l.parseAndCollect = function(t) {
    var e, n = this._needCollect;
    if ("string" != typeof t && !n) return t;
    if (n && !this._deduplication) return e = this.categories.length, this.categories[e] = t, e;
    var i = c(this);
    return null == (e = i.get(t)) && (n ? (e = this.categories.length, this.categories[e] = t, i.set(t, e)) : e = NaN), e;
};
var A = s;
export default A;
