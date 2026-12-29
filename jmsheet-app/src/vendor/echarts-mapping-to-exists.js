function n(t) {
    return t;
}
function i(t, e, i, r, a) {
    this._old = t;
    this._new = e;
    this._oldKeyGetter = i || n;
    this._newKeyGetter = r || n;
    this.context = a;
}
function r(t, e, n, i, r) {
    for(var a = 0; a < t.length; a++){
        var o = "_ec_" + r[i](t[a], a), s = e[o];
        null == s ? (n.push(o), e[o] = a) : (s.length || (e[o] = s = [
            s
        ]), s.push(a));
    }
}
i.prototype = {
    constructor: i,
    add: function(t) {
        return this._add = t, this;
    },
    update: function(t) {
        return this._update = t, this;
    },
    remove: function(t) {
        return this._remove = t, this;
    },
    execute: function() {
        var t = this._old, e = this._new, n = {}, i = [], a = [];
        for(r(t, {}, i, "_oldKeyGetter", this), r(e, n, a, "_newKeyGetter", this), o = 0; o < t.length; o++){
            if (null != (l = n[s = i[o]])) (u = l.length) ? (1 === u && (n[s] = null), l = l.shift()) : n[s] = null, this._update && this._update(l, o);
            else this._remove && this._remove(o);
        }
        for(var o = 0; o < a.length; o++){
            var s = a[o];
            if (n.hasOwnProperty(s)) {
                var l;
                if (null == (l = n[s])) continue;
                if (l.length) for(var c = 0, u = l.length; c < u; c++)this._add && this._add(l[c]);
                else this._add && this._add(l);
            }
        }
    }
};
var a = i;
export default a;
