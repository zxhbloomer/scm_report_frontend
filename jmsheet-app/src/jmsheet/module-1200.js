var i = require("./module-3.js"), r = require("./module-116.js"), a = require("./module-1201.js"), o = require("./module-175.js"), s = require("./module-62.js").windowOpen, l = r.extend({
    type: "sunburst",
    init: function() {},
    render: function(t, e, n, r) {
        var s = this;
        this.seriesModel = t;
        this.api = n;
        this.ecModel = e;
        var l = t.getData(), c = l.tree.root, u = t.getViewRoot(), A = this.group, h = t.get("renderLabelForZeroData"), d = [];
        u.eachNode(function(t) {
            d.push(t);
        });
        var f = this._oldChildren || [];
        if (function(n, r) {
            if (0 === n.length && 0 === r.length) return;
            function s(t) {
                return t.getId();
            }
            function u(i, o) {
                !function(n, i) {
                    h || !n || n.getValue() || (n = null);
                    if (n !== c && i !== c) {
                        if (i && i.piece) n ? (i.piece.updateData(!1, n, "normal", t, e), l.setItemGraphicEl(n.dataIndex, i.piece)) : function(t) {
                            if (!t) return;
                            t.piece && (A.remove(t.piece), t.piece = null);
                        }(i);
                        else if (n) {
                            var r = new a(n, t, e);
                            A.add(r);
                            l.setItemGraphicEl(n.dataIndex, r);
                        }
                    }
                }(null == i ? null : n[i], null == o ? null : r[o]);
            }
            new o(r, n, s, s).add(u).update(u).remove(i.curry(u, null)).execute();
        }(d, f), function(n, i) {
            if (i.depth > 0) {
                s.virtualPiece ? s.virtualPiece.updateData(!1, n, "normal", t, e) : (s.virtualPiece = new a(n, t, e), A.add(s.virtualPiece));
                i.piece._onclickEvent && i.piece.off("click", i.piece._onclickEvent);
                var r = function(t) {
                    s._rootToNode(i.parentNode);
                };
                i.piece._onclickEvent = r;
                s.virtualPiece.on("click", r);
            } else s.virtualPiece && (A.remove(s.virtualPiece), s.virtualPiece = null);
        }(c, u), r && r.highlight && r.highlight.piece) {
            var p = t.getShallow("highlightPolicy");
            r.highlight.piece.onEmphasis(p);
        } else if (r && r.unhighlight) {
            var g = this.virtualPiece;
            !g && c.children.length && (g = c.children[0].piece);
            g && g.onNormal();
        }
        this._initEvents();
        this._oldChildren = d;
    },
    dispose: function() {},
    _initEvents: function() {
        var t = this, e = function(e) {
            var n = !1;
            t.seriesModel.getViewRoot().eachNode(function(i) {
                if (!n && i.piece && i.piece.childAt(0) === e.target) {
                    var r = i.getModel().get("nodeClick");
                    if ("rootToNode" === r) t._rootToNode(i);
                    else if ("link" === r) {
                        var a = i.getModel(), o = a.get("link");
                        if (o) {
                            var l = a.get("target", !0) || "_blank";
                            s(o, l);
                        }
                    }
                    n = !0;
                }
            });
        };
        this.group._onclickEvent && this.group.off("click", this.group._onclickEvent);
        this.group.on("click", e);
        this.group._onclickEvent = e;
    },
    _rootToNode: function(t) {
        t !== this.seriesModel.getViewRoot() && this.api.dispatchAction({
            type: "sunburstRootToNode",
            from: this.uid,
            seriesId: this.seriesModel.id,
            targetNode: t
        });
    },
    containPoint: function(t, e) {
        var n = e.getData().getItemLayout(0);
        if (n) {
            var i = t[0] - n.cx, r = t[1] - n.cy, a = Math.sqrt(i * i + r * r);
            return a <= n.r && a >= n.r0;
        }
    }
});
module.exports = l;
