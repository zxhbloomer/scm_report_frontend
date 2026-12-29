var n = Array.prototype.slice, i = function(t) {
    this._$handlers = {};
    this._$eventProcessor = t;
};
function r(t, e, n, i, r, a) {
    var o = t._$handlers;
    if ("function" == typeof n && (r = i, i = n, n = null), !i || !e) return t;
    n = function(t, e) {
        var n = t._$eventProcessor;
        return null != e && n && n.normalizeQuery && (e = n.normalizeQuery(e)), e;
    }(t, n);
    o[e] || (o[e] = []);
    for(var s = 0; s < o[e].length; s++)if (o[e][s].h === i) return t;
    var l = {
        h: i,
        one: a,
        query: n,
        ctx: r || t,
        callAtLast: i.zrEventfulCallAtLast
    }, c = o[e].length - 1, u = o[e][c];
    return u && u.callAtLast ? o[e].splice(c, 0, l) : o[e].push(l), t;
}
i.prototype = {
    constructor: i,
    one: function(t, e, n, i) {
        return r(this, t, e, n, i, !0);
    },
    on: function(t, e, n, i) {
        return r(this, t, e, n, i, !1);
    },
    isSilent: function(t) {
        var e = this._$handlers;
        return !e[t] || !e[t].length;
    },
    off: function(t, e) {
        var n = this._$handlers;
        if (!t) return this._$handlers = {}, this;
        if (e) {
            if (n[t]) {
                for(var i = [], r = 0, a = n[t].length; r < a; r++)n[t][r].h !== e && i.push(n[t][r]);
                n[t] = i;
            }
            n[t] && 0 === n[t].length && delete n[t];
        } else delete n[t];
        return this;
    },
    trigger: function(t) {
        var e = this._$handlers[t], i = this._$eventProcessor;
        if (e) {
            var r = arguments, a = r.length;
            a > 3 && (r = n.call(r, 1));
            for(var o = e.length, s = 0; s < o;){
                var l = e[s];
                if (i && i.filter && null != l.query && !i.filter(t, l.query)) s++;
                else {
                    switch(a){
                        case 1:
                            l.h.call(l.ctx);
                            break;
                        case 2:
                            l.h.call(l.ctx, r[1]);
                            break;
                        case 3:
                            l.h.call(l.ctx, r[1], r[2]);
                            break;
                        default:
                            l.h.apply(l.ctx, r);
                    }
                    l.one ? (e.splice(s, 1), o--) : s++;
                }
            }
        }
        return i && i.afterTrigger && i.afterTrigger(t), this;
    },
    triggerWithContext: function(t) {
        var e = this._$handlers[t], i = this._$eventProcessor;
        if (e) {
            var r = arguments, a = r.length;
            a > 4 && (r = n.call(r, 1, r.length - 1));
            for(var o = r[r.length - 1], s = e.length, l = 0; l < s;){
                var c = e[l];
                if (i && i.filter && null != c.query && !i.filter(t, c.query)) l++;
                else {
                    switch(a){
                        case 1:
                            c.h.call(o);
                            break;
                        case 2:
                            c.h.call(o, r[1]);
                            break;
                        case 3:
                            c.h.call(o, r[1], r[2]);
                            break;
                        default:
                            c.h.apply(o, r);
                    }
                    c.one ? (e.splice(l, 1), s--) : l++;
                }
            }
        }
        return i && i.afterTrigger && i.afterTrigger(t), this;
    }
};
var a = i;
export default a;
