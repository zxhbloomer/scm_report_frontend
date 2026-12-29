import * as i from "./zrender-util.js";
import * as r from "./zrender-color-util.js";
import { linearMap as a } from "./echarts-number-util.js";
var o = i.each, s = i.isObject, l = -1, c = function(t) {
    var e = t.mappingMethod, n = t.type, r = this.option = i.clone(t);
    this.type = n;
    this.mappingMethod = e;
    this._normalizeData = w[e];
    var a = u[n];
    this.applyVisual = a.applyVisual;
    this.getColorMapper = a.getColorMapper;
    this._doMap = a._doMap[e];
    "piecewise" === e ? (A(r), function(t) {
        var e = t.pieceList;
        t.hasSpecialVisual = !1;
        i.each(e, function(e, n) {
            e.originIndex = n;
            null != e.visual && (t.hasSpecialVisual = !0);
        });
    }(r)) : "category" === e ? r.categories ? function(t) {
        var e = t.categories, n = t.visual, r = t.categoryMap = {};
        if (o(e, function(t, e) {
            r[t] = e;
        }), !i.isArray(n)) {
            var a = [];
            i.isObject(n) ? o(n, function(t, e) {
                var n = r[e];
                a[null != n ? n : l] = t;
            }) : a[l] = n;
            n = y(t, a);
        }
        for(var s = e.length - 1; s >= 0; s--)null == n[s] && (delete r[e[s]], e.pop());
    }(r) : A(r, !0) : (i.assert("linear" !== e || r.dataExtent), A(r));
};
c.prototype = {
    constructor: c,
    mapValueToVisual: function(t) {
        var e = this._normalizeData(t);
        return this._doMap(e, t);
    },
    getNormalizer: function() {
        return i.bind(this._normalizeData, this);
    }
};
var u = c.visualHandlers = {
    color: {
        applyVisual: f("color"),
        getColorMapper: function() {
            var t = this.option;
            return i.bind("category" === t.mappingMethod ? function(t, e) {
                return !e && (t = this._normalizeData(t)), p.call(this, t);
            } : function(e, n, i) {
                var a = !!i;
                return !n && (e = this._normalizeData(e)), i = r.fastLerp(e, t.parsedVisual, i), a ? i : r.stringify(i, "rgba");
            }, this);
        },
        _doMap: {
            linear: function(t) {
                return r.stringify(r.fastLerp(t, this.option.parsedVisual), "rgba");
            },
            category: p,
            piecewise: function(t, e) {
                var n = m.call(this, e);
                return null == n && (n = r.stringify(r.fastLerp(t, this.option.parsedVisual), "rgba")), n;
            },
            fixed: g
        }
    },
    colorHue: h(function(t, e) {
        return r.modifyHSL(t, e);
    }),
    colorSaturation: h(function(t, e) {
        return r.modifyHSL(t, null, e);
    }),
    colorLightness: h(function(t, e) {
        return r.modifyHSL(t, null, null, e);
    }),
    colorAlpha: h(function(t, e) {
        return r.modifyAlpha(t, e);
    }),
    opacity: {
        applyVisual: f("opacity"),
        _doMap: v([
            0,
            1
        ])
    },
    liftZ: {
        applyVisual: f("liftZ"),
        _doMap: {
            linear: g,
            category: g,
            piecewise: g,
            fixed: g
        }
    },
    symbol: {
        applyVisual: function(t, e, n) {
            var r = this.mapValueToVisual(t);
            if (i.isString(r)) n("symbol", r);
            else if (s(r)) for(var a in r)r.hasOwnProperty(a) && n(a, r[a]);
        },
        _doMap: {
            linear: d,
            category: p,
            piecewise: function(t, e) {
                var n = m.call(this, e);
                return null == n && (n = d.call(this, t)), n;
            },
            fixed: g
        }
    },
    symbolSize: {
        applyVisual: f("symbolSize"),
        _doMap: v([
            0,
            1
        ])
    }
};
function A(t, e) {
    var n = t.visual, r = [];
    i.isObject(n) ? o(n, function(t) {
        r.push(t);
    }) : null != n && r.push(n);
    e || 1 !== r.length || ({
        color: 1,
        symbol: 1
    }).hasOwnProperty(t.type) || (r[1] = r[0]);
    y(t, r);
}
function h(t) {
    return {
        applyVisual: function(e, n, i) {
            e = this.mapValueToVisual(e);
            i("color", t(n("color"), e));
        },
        _doMap: v([
            0,
            1
        ])
    };
}
function d(t) {
    var e = this.option.visual;
    return e[Math.round(a(t, [
        0,
        1
    ], [
        0,
        e.length - 1
    ], !0))] || {};
}
function f(t) {
    return function(e, n, i) {
        i(t, this.mapValueToVisual(e));
    };
}
function p(t) {
    var e = this.option.visual;
    return e[this.option.loop && t !== l ? t % e.length : t];
}
function g() {
    return this.option.visual[0];
}
function v(t) {
    return {
        linear: function(e) {
            return a(e, t, this.option.visual, !0);
        },
        category: p,
        piecewise: function(e, n) {
            var i = m.call(this, n);
            return null == i && (i = a(e, t, this.option.visual, !0)), i;
        },
        fixed: g
    };
}
function m(t) {
    var e = this.option, n = e.pieceList;
    if (e.hasSpecialVisual) {
        var i = n[c.findPieceIndex(t, n)];
        if (i && i.visual) return i.visual[this.type];
    }
}
function y(t, e) {
    return t.visual = e, "color" === t.type && (t.parsedVisual = i.map(e, function(t) {
        return r.parse(t);
    })), e;
}
var w = {
    linear: function(t) {
        return a(t, this.option.dataExtent, [
            0,
            1
        ], !0);
    },
    piecewise: function(t) {
        var e = this.option.pieceList, n = c.findPieceIndex(t, e, !0);
        if (null != n) return a(n, [
            0,
            e.length - 1
        ], [
            0,
            1
        ], !0);
    },
    category: function(t) {
        var e = this.option.categories ? this.option.categoryMap[t] : t;
        return null == e ? l : e;
    },
    fixed: i.noop
};
function b(t, e, n) {
    return t ? e <= n : e < n;
}
c.listVisualTypes = function() {
    var t = [];
    return i.each(u, function(e, n) {
        t.push(n);
    }), t;
};
c.addVisualHandler = function(t, e) {
    u[t] = e;
};
c.isValidType = function(t) {
    return u.hasOwnProperty(t);
};
c.eachVisual = function(t, e, n) {
    i.isObject(t) ? i.each(t, e, n) : e.call(n, t);
};
c.mapVisual = function(t, e, n) {
    var r, a = i.isArray(t) ? [] : i.isObject(t) ? {} : (r = !0, null);
    return c.eachVisual(t, function(t, i) {
        var o = e.call(n, t, i);
        r ? a = o : a[i] = o;
    }), a;
};
c.retrieveVisuals = function(t) {
    var e, n = {};
    return t && o(u, function(i, r) {
        t.hasOwnProperty(r) && (n[r] = t[r], e = !0);
    }), e ? n : null;
};
c.prepareVisualTypes = function(t) {
    if (s(t)) {
        var e = [];
        o(t, function(t, n) {
            e.push(n);
        });
        t = e;
    } else {
        if (!i.isArray(t)) return [];
        t = t.slice();
    }
    return t.sort(function(t, e) {
        return "color" === e && "color" !== t && 0 === t.indexOf("color") ? 1 : -1;
    }), t;
};
c.dependsOn = function(t, e) {
    return "color" === e ? !(!t || 0 !== t.indexOf(e)) : t === e;
};
c.findPieceIndex = function(t, e, n) {
    for(var i, r = 1 / 0, a = 0, o = e.length; a < o; a++){
        var s = e[a].value;
        if (null != s) {
            if (s === t || "string" == typeof s && s === t + "") return a;
            n && A(s, a);
        }
    }
    for(a = 0, o = e.length; a < o; a++){
        var l = e[a], c = l.interval, u = l.close;
        if (c) {
            if (c[0] === -1 / 0) {
                if (b(u[1], t, c[1])) return a;
            } else if (c[1] === 1 / 0) {
                if (b(u[0], c[0], t)) return a;
            } else if (b(u[0], c[0], t) && b(u[1], t, c[1])) return a;
            n && A(c[0], a);
            n && A(c[1], a);
        }
    }
    if (n) return t === 1 / 0 ? e.length - 1 : t === -1 / 0 ? 0 : i;
    function A(e, n) {
        var a = Math.abs(e - t);
        a < r && (r = a, i = n);
    }
};
var x = c;
export default x;
