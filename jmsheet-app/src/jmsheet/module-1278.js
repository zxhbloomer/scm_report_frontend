var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-61.js"), o = require("./module-546.js"), s = r.Group, l = [
    "width",
    "height"
], c = [
    "x",
    "y"
], u = o.extend({
    type: "legend.scroll",
    newlineDisabled: !0,
    init: function() {
        u.superCall(this, "init");
        this._currentIndex = 0;
        this.group.add(this._containerGroup = new s);
        this._containerGroup.add(this.getContentGroup());
        this.group.add(this._controllerGroup = new s);
        this._showController;
    },
    resetInner: function() {
        u.superCall(this, "resetInner");
        this._controllerGroup.removeAll();
        this._containerGroup.removeClipPath();
        this._containerGroup.__rectSize = null;
    },
    renderInner: function(t, e, n, a, o, s, l) {
        var c = this;
        u.superCall(this, "renderInner", t, e, n, a, o, s, l);
        var A = this._controllerGroup, h = e.get("pageIconSize", !0);
        i.isArray(h) || (h = [
            h,
            h
        ]);
        f("pagePrev", 0);
        var d = e.getModel("pageTextStyle");
        function f(t, n) {
            var o = t + "DataIndex", s = r.createIcon(e.get("pageIcons", !0)[e.getOrient().name][n], {
                onclick: i.bind(c._pageGo, c, o, e, a)
            }, {
                x: -h[0] / 2,
                y: -h[1] / 2,
                width: h[0],
                height: h[1]
            });
            s.name = t;
            A.add(s);
        }
        A.add(new r.Text({
            name: "pageText",
            style: {
                textFill: d.getTextColor(),
                font: d.getFont(),
                textVerticalAlign: "middle",
                textAlign: "center"
            },
            silent: !0
        }));
        f("pageNext", 1);
    },
    layoutInner: function(t, e, n, r, o, s) {
        var u = this.getSelectorGroup(), A = t.getOrient().index, h = l[A], d = c[A], f = l[1 - A], p = c[1 - A];
        o && a.box("horizontal", u, t.get("selectorItemGap", !0));
        var g = t.get("selectorButtonGap", !0), v = u.getBoundingRect(), m = [
            -v.x,
            -v.y
        ], y = i.clone(n);
        o && (y[h] = n[h] - v[h] - g);
        var w = this._layoutContentAndController(t, r, y, A, h, f, p);
        if (o) {
            if ("end" === s) m[A] += w[h] + g;
            else {
                var b = v[h] + g;
                m[A] -= b;
                w[d] -= b;
            }
            w[h] += v[h] + g;
            m[1 - A] += w[p] + w[f] / 2 - v[f] / 2;
            w[f] = Math.max(w[f], v[f]);
            w[p] = Math.min(w[p], v[p] + m[1 - A]);
            u.attr("position", m);
        }
        return w;
    },
    _layoutContentAndController: function(t, e, n, o, s, l, c) {
        var u = this.getContentGroup(), A = this._containerGroup, h = this._controllerGroup;
        a.box(t.get("orient"), u, t.get("itemGap"), o ? n.width : null, o ? null : n.height);
        a.box("horizontal", h, t.get("pageButtonItemGap", !0));
        var d = u.getBoundingRect(), f = h.getBoundingRect(), p = this._showController = d[s] > n[s], g = [
            -d.x,
            -d.y
        ];
        e || (g[o] = u.position[o]);
        var v = [
            0,
            0
        ], m = [
            -f.x,
            -f.y
        ], y = i.retrieve2(t.get("pageButtonGap", !0), t.get("itemGap", !0));
        p && ("end" === t.get("pageButtonPosition", !0) ? m[o] += n[s] - f[s] : v[o] += f[s] + y);
        m[1 - o] += d[l] / 2 - f[l] / 2;
        u.attr("position", g);
        A.attr("position", v);
        h.attr("position", m);
        var w = {
            x: 0,
            y: 0
        };
        if (w[s] = p ? n[s] : d[s], w[l] = Math.max(d[l], f[l]), w[c] = Math.min(0, f[c] + m[1 - o]), A.__rectSize = n[s], p) {
            var b = {
                x: 0,
                y: 0
            };
            b[s] = Math.max(n[s] - f[s] - y, 0);
            b[l] = w[l];
            A.setClipPath(new r.Rect({
                shape: b
            }));
            A.__rectSize = b[s];
        } else h.eachChild(function(t) {
            t.attr({
                invisible: !0,
                silent: !0
            });
        });
        var x = this._getPageInfo(t);
        return null != x.pageIndex && r.updateProps(u, {
            position: x.contentPosition
        }, !!p && t), this._updatePageInfoView(t, x), w;
    },
    _pageGo: function(t, e, n) {
        var i = this._getPageInfo(e)[t];
        null != i && n.dispatchAction({
            type: "legendScroll",
            scrollDataIndex: i,
            legendId: e.id
        });
    },
    _updatePageInfoView: function(t, e) {
        var n = this._controllerGroup;
        i.each([
            "pagePrev",
            "pageNext"
        ], function(i) {
            var r = null != e[i + "DataIndex"], a = n.childOfName(i);
            a && (a.setStyle("fill", r ? t.get("pageIconColor", !0) : t.get("pageIconInactiveColor", !0)), a.cursor = r ? "pointer" : "default");
        });
        var r = n.childOfName("pageText"), a = t.get("pageFormatter"), o = e.pageIndex, s = null != o ? o + 1 : 0, l = e.pageCount;
        r && a && r.setStyle("text", i.isString(a) ? a.replace("{current}", s).replace("{total}", l) : a({
            current: s,
            total: l
        }));
    },
    _getPageInfo: function(t) {
        var e = t.get("scrollDataIndex", !0), n = this.getContentGroup(), i = this._containerGroup.__rectSize, r = t.getOrient().index, a = l[r], o = c[r], s = this._findTargetItemIndex(e), u = n.children(), A = u[s], h = u.length, d = h ? 1 : 0, f = {
            contentPosition: n.position.slice(),
            pageCount: d,
            pageIndex: d - 1,
            pagePrevDataIndex: null,
            pageNextDataIndex: null
        };
        if (!A) return f;
        var p = w(A);
        f.contentPosition[r] = -p.s;
        for(var g = s + 1, v = p, m = p, y = null; g <= h; ++g)(!(y = w(u[g])) && m.e > v.s + i || y && !b(y, v.s)) && (v = m.i > v.i ? m : y) && (null == f.pageNextDataIndex && (f.pageNextDataIndex = v.i), ++f.pageCount), m = y;
        for(g = s - 1, v = p, m = p, y = null; g >= -1; --g)(y = w(u[g])) && b(m, y.s) || !(v.i < m.i) || (m = v, null == f.pagePrevDataIndex && (f.pagePrevDataIndex = v.i), ++f.pageCount, ++f.pageIndex), v = y;
        return f;
        function w(t) {
            if (t) {
                var e = t.getBoundingRect(), n = e[o] + t.position[r];
                return {
                    s: n,
                    e: n + e[a],
                    i: t.__legendDataIndex
                };
            }
        }
        function b(t, e) {
            return t.e >= e && t.s <= e + i;
        }
    },
    _findTargetItemIndex: function(t) {
        return this._showController ? (this.getContentGroup().eachChild(function(i, r) {
            var a = i.__legendDataIndex;
            null == n && null != a && (n = r);
            a === t && (e = r);
        }), null != e ? e : n) : 0;
        var e, n;
    }
}), A = u;
module.exports = A;
