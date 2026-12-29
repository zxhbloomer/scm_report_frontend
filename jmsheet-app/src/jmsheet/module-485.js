require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = i.each, a = i.filter, o = i.map, s = i.isArray, l = i.indexOf, c = i.isObject, u = i.isString, A = i.createHashMap, h = i.assert, d = i.clone, f = i.merge, p = i.extend, g = i.mixin, v = require("./module-47.js"), m = require("./module-75.js"), y = require("./module-79.js"), w = require("./module-1035.js"), b = require("./module-497.js"), x = require("./module-131.js").resetSourceDefaulter, B = "\0_ec_inner", C = m.extend({
    init: function(t, e, n, i) {
        n = n || {};
        this.option = null;
        this._theme = new m(n);
        this._optionManager = i;
    },
    setOption: function(t, e) {
        h(!(B in t), "please use chart.getOption()");
        this._optionManager.setOption(t, e);
        this.resetOption(null);
    },
    resetOption: function(t) {
        var e = !1, n = this._optionManager;
        if (!t || "recreate" === t) {
            var i = n.mountOption("recreate" === t);
            this.option && "recreate" !== t ? (this.restoreData(), this.mergeOption(i)) : _.call(this, i);
            e = !0;
        }
        if ("timeline" !== t && "media" !== t || this.restoreData(), !t || "recreate" === t || "timeline" === t) {
            var a = n.getTimelineOption(this);
            a && (this.mergeOption(a), e = !0);
        }
        if (!t || "recreate" === t || "media" === t) {
            var o = n.getMediaOption(this, this._api);
            o.length && r(o, function(t) {
                this.mergeOption(t, e = !0);
            }, this);
        }
        return e;
    },
    mergeOption: function(t) {
        var e = this.option, n = this._componentsMap, i = [];
        x(this);
        r(t, function(t, n) {
            null != t && (y.hasClass(n) ? n && i.push(n) : e[n] = null == e[n] ? d(t) : f(e[n], t, !0));
        });
        y.topologicalTravel(i, y.getAllClassMainTypes(), function(i, a) {
            var o = v.normalizeToArray(t[i]), l = v.mappingToExists(n.get(i), o);
            v.makeIdAndName(l);
            r(l, function(t, e) {
                var n = t.option;
                c(n) && (t.keyInfo.mainType = i, t.keyInfo.subType = function(t, e, n) {
                    var i = e.type ? e.type : n ? n.subType : y.determineSubType(t, e);
                    return i;
                }(i, n, t.exist));
            });
            var u = function(t, e) {
                s(e) || (e = e ? [
                    e
                ] : []);
                var n = {};
                return r(e, function(e) {
                    n[e] = (t.get(e) || []).slice();
                }), n;
            }(n, a);
            e[i] = [];
            n.set(i, []);
            r(l, function(t, r) {
                var a = t.exist, o = t.option;
                if (h(c(o) || a, "Empty component definition"), o) {
                    var s = y.getClass(i, t.keyInfo.subType, !0);
                    if (a && a.constructor === s) a.name = t.keyInfo.name, a.mergeOption(o, this), a.optionUpdated(o, !1);
                    else {
                        var l = p({
                            dependentModels: u,
                            componentIndex: r
                        }, t.keyInfo);
                        a = new s(o, this, this, l);
                        p(a, l);
                        a.init(o, this, this, l);
                        a.optionUpdated(null, !0);
                    }
                } else a.mergeOption({}, this), a.optionUpdated({}, !1);
                n.get(i)[r] = a;
                e[i][r] = a.option;
            }, this);
            "series" === i && S(this, n.get("series"));
        }, this);
        this._seriesIndicesMap = A(this._seriesIndices = this._seriesIndices || []);
    },
    getOption: function() {
        var t = d(this.option);
        return r(t, function(e, n) {
            if (y.hasClass(n)) {
                for(var i = (e = v.normalizeToArray(e)).length - 1; i >= 0; i--)v.isIdInner(e[i]) && e.splice(i, 1);
                t[n] = e;
            }
        }), delete t[B], t;
    },
    getTheme: function() {
        return this._theme;
    },
    getComponent: function(t, e) {
        var n = this._componentsMap.get(t);
        if (n) return n[e || 0];
    },
    queryComponents: function(t) {
        var e = t.mainType;
        if (!e) return [];
        var n, i = t.index, r = t.id, c = t.name, u = this._componentsMap.get(e);
        if (!u || !u.length) return [];
        if (null != i) s(i) || (i = [
            i
        ]), n = a(o(i, function(t) {
            return u[t];
        }), function(t) {
            return !!t;
        });
        else if (null != r) {
            var A = s(r);
            n = a(u, function(t) {
                return A && l(r, t.id) >= 0 || !A && t.id === r;
            });
        } else if (null != c) {
            var h = s(c);
            n = a(u, function(t) {
                return h && l(c, t.name) >= 0 || !h && t.name === c;
            });
        } else n = u.slice();
        return k(n, t);
    },
    findComponents: function(t) {
        var e, n, i, r, o, s = t.query, l = t.mainType, c = (n = l + "Index", i = l + "Id", r = l + "Name", !(e = s) || null == e[n] && null == e[i] && null == e[r] ? null : {
            mainType: l,
            index: e[n],
            id: e[i],
            name: e[r]
        }), u = c ? this.queryComponents(c) : this._componentsMap.get(l);
        return o = k(u, t), t.filter ? a(o, t.filter) : o;
    },
    eachComponent: function(t, e, n) {
        var i = this._componentsMap;
        if ("function" == typeof t) n = e, e = t, i.each(function(t, i) {
            r(t, function(t, r) {
                e.call(n, i, t, r);
            });
        });
        else if (u(t)) r(i.get(t), e, n);
        else if (c(t)) {
            var a = this.findComponents(t);
            r(a, e, n);
        }
    },
    getSeriesByName: function(t) {
        var e = this._componentsMap.get("series");
        return a(e, function(e) {
            return e.name === t;
        });
    },
    getSeriesByIndex: function(t) {
        return this._componentsMap.get("series")[t];
    },
    getSeriesByType: function(t) {
        var e = this._componentsMap.get("series");
        return a(e, function(e) {
            return e.subType === t;
        });
    },
    getSeries: function() {
        return this._componentsMap.get("series").slice();
    },
    getSeriesCount: function() {
        return this._componentsMap.get("series").length;
    },
    eachSeries: function(t, e) {
        r(this._seriesIndices, function(n) {
            var i = this._componentsMap.get("series")[n];
            t.call(e, i, n);
        }, this);
    },
    eachRawSeries: function(t, e) {
        r(this._componentsMap.get("series"), t, e);
    },
    eachSeriesByType: function(t, e, n) {
        r(this._seriesIndices, function(i) {
            var r = this._componentsMap.get("series")[i];
            r.subType === t && e.call(n, r, i);
        }, this);
    },
    eachRawSeriesByType: function(t, e, n) {
        return r(this.getSeriesByType(t), e, n);
    },
    isSeriesFiltered: function(t) {
        return null == this._seriesIndicesMap.get(t.componentIndex);
    },
    getCurrentSeriesIndices: function() {
        return (this._seriesIndices || []).slice();
    },
    filterSeries: function(t, e) {
        S(this, a(this._componentsMap.get("series"), t, e));
    },
    restoreData: function(t) {
        var e = this._componentsMap;
        S(this, e.get("series"));
        var n = [];
        e.each(function(t, e) {
            n.push(e);
        });
        y.topologicalTravel(n, y.getAllClassMainTypes(), function(n, i) {
            r(e.get(n), function(e) {
                ("series" !== n || !function(t, e) {
                    if (e) {
                        var n = e.seiresIndex, i = e.seriesId, r = e.seriesName;
                        return null != n && t.componentIndex !== n || null != i && t.id !== i || null != r && t.name !== r;
                    }
                }(e, t)) && e.restoreData();
            });
        });
    }
});
function _(t) {
    var e, n, i;
    this.option = {};
    this.option[B] = 1;
    this._componentsMap = A({
        series: []
    });
    this._seriesIndices;
    this._seriesIndicesMap;
    e = t;
    n = this._theme.option;
    i = e.color && !e.colorLayer;
    r(n, function(t, n) {
        "colorLayer" === n && i || y.hasClass(n) || ("object" == typeof t ? e[n] = e[n] ? f(e[n], t, !1) : d(t) : null == e[n] && (e[n] = t));
    });
    f(t, w, !1);
    this.mergeOption(t);
}
function S(t, e) {
    t._seriesIndicesMap = A(t._seriesIndices = o(e, function(t) {
        return t.componentIndex;
    }) || []);
}
function k(t, e) {
    return e.hasOwnProperty("subType") ? a(t, function(t) {
        return t.subType === e.subType;
    }) : t;
}
g(C, b);
var I = C;
module.exports = I;
