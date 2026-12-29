require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-171.js"), a = require("./module-32.js"), o = require("./module-520.js"), s = require("./module-175.js"), l = i.curry, c = i.each, u = i.map, A = Math.min, h = Math.max, d = Math.pow, f = 1e4, p = 6, g = 6, v = "globalPan", m = {
    w: [
        0,
        0
    ],
    e: [
        0,
        1
    ],
    n: [
        1,
        0
    ],
    s: [
        1,
        1
    ]
}, y = {
    w: "ew",
    e: "ew",
    n: "ns",
    s: "ns",
    ne: "nesw",
    sw: "nesw",
    nw: "nwse",
    se: "nwse"
}, w = {
    brushStyle: {
        lineWidth: 2,
        stroke: "rgba(0,0,0,0.3)",
        fill: "rgba(0,0,0,0.1)"
    },
    transformable: !0,
    brushMode: "single",
    removeOnClick: !1
}, b = 0;
function x(t) {
    r.call(this);
    this._zr = t;
    this.group = new a.Group;
    this._brushType;
    this._brushOption;
    this._panels;
    this._track = [];
    this._dragging;
    this._covers = [];
    this._creatingCover;
    this._creatingPanel;
    this._enableGlobalPan;
    this._uid = "brushController_" + b++;
    this._handlers = {};
    c(X, function(t, e) {
        this._handlers[e] = i.bind(t, this);
    }, this);
}
function B(t, e) {
    var n = J[e.brushType].createCover(t, e);
    return n.__brushOption = e, S(n, e), t.group.add(n), n;
}
function C(t, e) {
    var n = I(e);
    return n.endCreating && (n.endCreating(t, e), S(e, e.__brushOption)), e;
}
function _(t, e) {
    var n = e.__brushOption;
    I(e).updateCoverShape(t, e, n.range, n);
}
function S(t, e) {
    var n = e.z;
    null == n && (n = f);
    t.traverse(function(t) {
        t.z = n;
        t.z2 = n;
    });
}
function k(t, e) {
    I(e).updateCommon(t, e);
    _(t, e);
}
function I(t) {
    return J[t.__brushOption.brushType];
}
function L(t, e, n) {
    var i, r = t._panels;
    if (!r) return !0;
    var a = t._transform;
    return c(r, function(t) {
        t.isTargetByCursor(e, n, a) && (i = t);
    }), i;
}
function M(t, e) {
    var n = t._panels;
    if (!n) return !0;
    var i = e.__brushOption.panelId;
    return null == i || n[i];
}
function T(t) {
    var e = t._covers, n = e.length;
    return c(e, function(e) {
        t.group.remove(e);
    }, t), e.length = 0, !!n;
}
function D(t, e) {
    var n = u(t._covers, function(t) {
        var e = t.__brushOption, n = i.clone(e.range);
        return {
            brushType: e.brushType,
            panelId: e.panelId,
            range: n
        };
    });
    t.trigger("brush", n, {
        isEnd: !!e.isEnd,
        removeOnClick: !!e.removeOnClick
    });
}
function F(t) {
    var e = t.length - 1;
    return e < 0 && (e = 0), [
        t[0],
        t[e]
    ];
}
function E(t, e, n, i) {
    var r = new a.Group;
    return r.add(new a.Rect({
        name: "main",
        style: U(n),
        silent: !0,
        draggable: !0,
        cursor: "move",
        drift: l(t, e, r, "nswe"),
        ondragend: l(D, e, {
            isEnd: !0
        })
    })), c(i, function(n) {
        r.add(new a.Rect({
            name: n,
            style: {
                opacity: 0
            },
            draggable: !0,
            silent: !0,
            invisible: !0,
            drift: l(t, e, r, n),
            ondragend: l(D, e, {
                isEnd: !0
            })
        }));
    }), r;
}
function O(t, e, n, i) {
    var r = i.brushStyle.lineWidth || 0, a = h(r, g), o = n[0][0], s = n[1][0], l = o - r / 2, c = s - r / 2, u = n[0][1], A = n[1][1], d = u - a + r / 2, f = A - a + r / 2, p = u - o, v = A - s, m = p + r, y = v + r;
    N(t, e, "main", o, s, p, v);
    i.transformable && (N(t, e, "w", l, c, a, y), N(t, e, "e", d, c, a, y), N(t, e, "n", l, c, m, a), N(t, e, "s", l, f, m, a), N(t, e, "nw", l, c, a, a), N(t, e, "ne", d, c, a, a), N(t, e, "sw", l, f, a, a), N(t, e, "se", d, f, a, a));
}
function P(t, e) {
    var n = e.__brushOption, i = n.transformable, r = e.childAt(0);
    r.useStyle(U(n));
    r.attr({
        silent: !i,
        cursor: i ? "move" : "default"
    });
    c([
        "w",
        "e",
        "n",
        "s",
        "se",
        "sw",
        "ne",
        "nw"
    ], function(n) {
        var r = e.childOfName(n), a = R(t, n);
        r && r.attr({
            silent: !i,
            invisible: !i,
            cursor: i ? y[a] + "-resize" : null
        });
    });
}
function N(t, e, n, i, r, a, o) {
    var s, l, c, u, d, f = e.childOfName(n);
    f && f.setShape((s = V(t, e, [
        [
            i,
            r
        ],
        [
            i + a,
            r + o
        ]
    ]), l = A(s[0][0], s[1][0]), c = A(s[0][1], s[1][1]), u = h(s[0][0], s[1][0]), d = h(s[0][1], s[1][1]), {
        x: l,
        y: c,
        width: u - l,
        height: d - c
    }));
}
function U(t) {
    return i.defaults({
        strokeNoScale: !0
    }, t.brushStyle);
}
function Q(t, e, n, i) {
    var r = [
        A(t, n),
        A(e, i)
    ], a = [
        h(t, n),
        h(e, i)
    ];
    return [
        [
            r[0],
            a[0]
        ],
        [
            r[1],
            a[1]
        ]
    ];
}
function R(t, e) {
    if (e.length > 1) return ("e" === (n = [
        R(t, (e = e.split(""))[0]),
        R(t, e[1])
    ])[0] || "w" === n[0]) && n.reverse(), n.join("");
    var n = a.transformDirection({
        w: "left",
        e: "right",
        n: "top",
        s: "bottom"
    }[e], function(t) {
        return a.getTransform(t.group);
    }(t));
    return ({
        left: "w",
        right: "e",
        top: "n",
        bottom: "s"
    })[n];
}
function H(t, e, n, i, r, a, o, s) {
    var l = i.__brushOption, u = t(l.range), A = z(n, a, o);
    c(r.split(""), function(t) {
        var e = m[t];
        u[e[0]][e[1]] += A[e[0]];
    });
    l.range = e(Q(u[0][0], u[1][0], u[0][1], u[1][1]));
    k(n, i);
    D(n, {
        isEnd: !1
    });
}
function j(t, e, n, i, r) {
    var a = e.__brushOption.range, o = z(t, n, i);
    c(a, function(t) {
        t[0] += o[0];
        t[1] += o[1];
    });
    k(t, e);
    D(t, {
        isEnd: !1
    });
}
function z(t, e, n) {
    var i = t.group, r = i.transformCoordToLocal(e, n), a = i.transformCoordToLocal(0, 0);
    return [
        r[0] - a[0],
        r[1] - a[1]
    ];
}
function V(t, e, n) {
    var r = M(t, e);
    return r && !0 !== r ? r.clipPath(n, t._transform) : i.clone(n);
}
function G(t) {
    var e = t.event;
    e.preventDefault && e.preventDefault();
}
function W(t, e, n) {
    return t.childOfName("main").contain(e, n);
}
function K(t, e, n, r) {
    var a, o = t._creatingCover, s = t._creatingPanel, l = t._brushOption;
    if (t._track.push(n.slice()), function(t) {
        var e = t._track;
        if (!e.length) return !1;
        var n = e[e.length - 1], i = e[0], r = n[0] - i[0], a = n[1] - i[1];
        return d(r * r + a * a, .5) > p;
    }(t) || o) {
        if (s && !o) {
            "single" === l.brushMode && T(t);
            var c = i.clone(l);
            c.brushType = q(c.brushType, s);
            c.panelId = !0 === s ? null : s.panelId;
            o = t._creatingCover = B(t, c);
            t._covers.push(o);
        }
        if (o) {
            var u = J[q(t._brushType, s)];
            o.__brushOption.range = u.getCreatingRange(V(t, o, t._track));
            r && (C(t, o), u.updateCommon(t, o));
            _(t, o);
            a = {
                isEnd: r
            };
        }
    } else r && "single" === l.brushMode && l.removeOnClick && L(t, e, n) && T(t) && (a = {
        isEnd: r,
        removeOnClick: !0
    });
    return a;
}
function q(t, e) {
    return "auto" === t ? e.defaultBrushType : t;
}
x.prototype = {
    constructor: x,
    enableBrush: function(t) {
        var e, n;
        return this._brushType && (n = (e = this)._zr, o.release(n, v, e._uid), function(t, e) {
            c(e, function(e, n) {
                t.off(n, e);
            });
        }(n, e._handlers), e._brushType = e._brushOption = null), t.brushType && function(t, e) {
            var n = t._zr;
            t._enableGlobalPan || o.take(n, v, t._uid);
            (function(t, e) {
                c(e, function(e, n) {
                    t.on(n, e);
                });
            })(n, t._handlers);
            t._brushType = e.brushType;
            t._brushOption = i.merge(i.clone(w), e, !0);
        }(this, t), this;
    },
    setPanels: function(t) {
        if (t && t.length) {
            var e = this._panels = {};
            i.each(t, function(t) {
                e[t.panelId] = i.clone(t);
            });
        } else this._panels = null;
        return this;
    },
    mount: function(t) {
        t = t || {};
        this._enableGlobalPan = t.enableGlobalPan;
        var e = this.group;
        return this._zr.add(e), e.attr({
            position: t.position || [
                0,
                0
            ],
            rotation: t.rotation || 0,
            scale: t.scale || [
                1,
                1
            ]
        }), this._transform = e.getLocalTransform(), this;
    },
    eachCover: function(t, e) {
        c(this._covers, t, e);
    },
    updateCovers: function(t) {
        t = i.map(t, function(t) {
            return i.merge(i.clone(w), t, !0);
        });
        var e = "\0-brush-index-", n = this._covers, r = this._covers = [], a = this, o = this._creatingCover;
        return new s(n, t, function(t, e) {
            return l(t.__brushOption, e);
        }, l).add(c).update(c).remove(function(t) {
            n[t] !== o && a.group.remove(n[t]);
        }).execute(), this;
        function l(t, n) {
            return (null != t.id ? t.id : e + n) + "-" + t.brushType;
        }
        function c(e, i) {
            var s = t[e];
            if (null != i && n[i] === o) r[e] = n[i];
            else {
                var l = r[e] = null != i ? (n[i].__brushOption = s, n[i]) : C(a, B(a, s));
                k(a, l);
            }
        }
    },
    unmount: function() {
        return this.enableBrush(!1), T(this), this._zr.remove(this.group), this;
    },
    dispose: function() {
        this.unmount();
        this.off();
    }
};
i.mixin(x, r);
var X = {
    mousedown: function(t) {
        if (this._dragging) Y(this, t);
        else if (!t.target || !t.target.draggable) {
            G(t);
            var e = this.group.transformCoordToLocal(t.offsetX, t.offsetY);
            this._creatingCover = null;
            (this._creatingPanel = L(this, t, e)) && (this._dragging = !0, this._track = [
                e.slice()
            ]);
        }
    },
    mousemove: function(t) {
        var e = t.offsetX, n = t.offsetY, i = this.group.transformCoordToLocal(e, n);
        if (function(t, e, n) {
            if (t._brushType && !function(t, e, n) {
                var i = t._zr;
                return e < 0 || e > i.getWidth() || n < 0 || n > i.getHeight();
            }(t, e)) {
                var i = t._zr, r = t._covers, a = L(t, e, n);
                if (!t._dragging) for(var o = 0; o < r.length; o++){
                    var s = r[o].__brushOption;
                    if (a && (!0 === a || s.panelId === a.panelId) && J[s.brushType].contain(r[o], n[0], n[1])) return;
                }
                a && i.setCursorStyle("crosshair");
            }
        }(this, t, i), this._dragging) {
            G(t);
            var r = K(this, t, i, !1);
            r && D(this, r);
        }
    },
    mouseup: function(t) {
        Y(this, t);
    }
};
function Y(t, e) {
    if (t._dragging) {
        G(e);
        var n = e.offsetX, i = e.offsetY, r = t.group.transformCoordToLocal(n, i), a = K(t, e, r, !0);
        t._dragging = !1;
        t._track = [];
        t._creatingCover = null;
        a && D(t, a);
    }
}
var J = {
    lineX: Z(0),
    lineY: Z(1),
    rect: {
        createCover: function(t, e) {
            return E(l(H, function(t) {
                return t;
            }, function(t) {
                return t;
            }), t, e, [
                "w",
                "e",
                "n",
                "s",
                "se",
                "sw",
                "ne",
                "nw"
            ]);
        },
        getCreatingRange: function(t) {
            var e = F(t);
            return Q(e[1][0], e[1][1], e[0][0], e[0][1]);
        },
        updateCoverShape: function(t, e, n, i) {
            O(t, e, n, i);
        },
        updateCommon: P,
        contain: W
    },
    polygon: {
        createCover: function(t, e) {
            var n = new a.Group;
            return n.add(new a.Polyline({
                name: "main",
                style: U(e),
                silent: !0
            })), n;
        },
        getCreatingRange: function(t) {
            return t;
        },
        endCreating: function(t, e) {
            e.remove(e.childAt(0));
            e.add(new a.Polygon({
                name: "main",
                draggable: !0,
                drift: l(j, t, e),
                ondragend: l(D, t, {
                    isEnd: !0
                })
            }));
        },
        updateCoverShape: function(t, e, n, i) {
            e.childAt(0).setShape({
                points: V(t, e, n)
            });
        },
        updateCommon: P,
        contain: W
    }
};
function Z(t) {
    return {
        createCover: function(e, n) {
            return E(l(H, function(e) {
                var n = [
                    e,
                    [
                        0,
                        100
                    ]
                ];
                return t && n.reverse(), n;
            }, function(e) {
                return e[t];
            }), e, n, [
                [
                    "w",
                    "e"
                ],
                [
                    "n",
                    "s"
                ]
            ][t]);
        },
        getCreatingRange: function(e) {
            var n = F(e);
            return [
                A(n[0][t], n[1][t]),
                h(n[0][t], n[1][t])
            ];
        },
        updateCoverShape: function(e, n, i, r) {
            var a, o = M(e, n);
            if (!0 !== o && o.getLinearBrushOtherExtent) a = o.getLinearBrushOtherExtent(t, e._transform);
            else {
                var s = e._zr;
                a = [
                    0,
                    [
                        s.getWidth(),
                        s.getHeight()
                    ][1 - t]
                ];
            }
            var l = [
                i,
                a
            ];
            t && l.reverse();
            O(e, n, l, r);
        },
        updateCommon: P,
        contain: W
    };
}
var $ = x;
module.exports = $;
