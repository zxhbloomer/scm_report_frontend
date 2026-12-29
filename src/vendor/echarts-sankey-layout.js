import * as i from './echarts-layout.js';
import * as r from './zrender-util.js';
import { groupData as a } from './echarts-data-normalization.js';
function o(t) {
    var e = t.hostGraph.data.getRawDataItem(t.dataIndex);
    return null != e.depth && e.depth >= 0;
}
function s(t, e, n, i, a) {
    var o = "vertical" === a ? "x" : "y";
    r.each(t, function(t) {
        var r, s, l;
        t.sort(function(t, e) {
            return t.getLayout()[o] - e.getLayout()[o];
        });
        for(var c = 0, u = t.length, A = "vertical" === a ? "dx" : "dy", h = 0; h < u; h++)(l = c - (s = t[h]).getLayout()[o]) > 0 && (r = s.getLayout()[o] + l, "vertical" === a ? s.setLayout({
            x: r
        }, !0) : s.setLayout({
            y: r
        }, !0)), c = s.getLayout()[o] + s.getLayout()[A] + e;
        if ((l = c - e - ("vertical" === a ? i : n)) > 0) for(r = s.getLayout()[o] - l, "vertical" === a ? s.setLayout({
            x: r
        }, !0) : s.setLayout({
            y: r
        }, !0), c = r, h = u - 2; h >= 0; --h)(l = (s = t[h]).getLayout()[o] + s.getLayout()[A] + e - c) > 0 && (r = s.getLayout()[o] - l, "vertical" === a ? s.setLayout({
            x: r
        }, !0) : s.setLayout({
            y: r
        }, !0)), c = s.getLayout()[o];
    });
}
function l(t, e, n) {
    r.each(t.slice().reverse(), function(t) {
        r.each(t, function(t) {
            if (t.outEdges.length) {
                var i = p(t.outEdges, c, n) / p(t.outEdges, f, n);
                if (isNaN(i)) {
                    var r = t.outEdges.length;
                    i = r ? p(t.outEdges, u, n) / r : 0;
                }
                if ("vertical" === n) {
                    var a = t.getLayout().x + (i - d(t, n)) * e;
                    t.setLayout({
                        x: a
                    }, !0);
                } else {
                    var o = t.getLayout().y + (i - d(t, n)) * e;
                    t.setLayout({
                        y: o
                    }, !0);
                }
            }
        });
    });
}
function c(t, e) {
    return d(t.node2, e) * t.getValue();
}
function u(t, e) {
    return d(t.node2, e);
}
function A(t, e) {
    return d(t.node1, e) * t.getValue();
}
function h(t, e) {
    return d(t.node1, e);
}
function d(t, e) {
    return "vertical" === e ? t.getLayout().x + t.getLayout().dx / 2 : t.getLayout().y + t.getLayout().dy / 2;
}
function f(t) {
    return t.getValue();
}
function p(t, e, n) {
    for(var i = 0, r = t.length, a = -1; ++a < r;){
        var o = +e.call(t, t[a], n);
        isNaN(o) || (i += o);
    }
    return i;
}
function g(t, e, n) {
    r.each(t, function(t) {
        r.each(t, function(t) {
            if (t.inEdges.length) {
                var i = p(t.inEdges, A, n) / p(t.inEdges, f, n);
                if (isNaN(i)) {
                    var r = t.inEdges.length;
                    i = r ? p(t.inEdges, h, n) / r : 0;
                }
                if ("vertical" === n) {
                    var a = t.getLayout().x + (i - d(t, n)) * e;
                    t.setLayout({
                        x: a
                    }, !0);
                } else {
                    var o = t.getLayout().y + (i - d(t, n)) * e;
                    t.setLayout({
                        y: o
                    }, !0);
                }
            }
        });
    });
}
export default function(t, e, n) {
    t.eachSeriesByType("sankey", function(t) {
        var n = t.get("nodeWidth"), c = t.get("nodeGap"), u = function(t, e) {
            return i.getLayoutRect(t.getBoxLayoutParams(), {
                width: e.getWidth(),
                height: e.getHeight()
            });
        }(t, e);
        t.layoutInfo = u;
        var A = u.width, h = u.height, d = t.getGraph(), v = d.nodes, m = d.edges;
        !function(t) {
            r.each(t, function(t) {
                var e = p(t.outEdges, f), n = p(t.inEdges, f), i = t.getValue() || 0, r = Math.max(e, n, i);
                t.setLayout({
                    value: r
                }, !0);
            });
        }(v);
        (function(t, e, n, i, c, u, A, h, d) {
            (function(t, e, n, i, a, s, l) {
                for(var c = [], u = [], A = [], h = [], d = 0, f = 0, p = 0; p < e.length; p++)c[p] = 1;
                for(p = 0; p < t.length; p++)u[p] = t[p].inEdges.length, 0 === u[p] && A.push(t[p]);
                var g = -1;
                for(; A.length;){
                    for(var v = 0; v < A.length; v++){
                        var m = A[v], y = m.hostGraph.data.getRawDataItem(m.dataIndex), w = null != y.depth && y.depth >= 0;
                        w && y.depth > g && (g = y.depth);
                        m.setLayout({
                            depth: w ? y.depth : d
                        }, !0);
                        "vertical" === s ? m.setLayout({
                            dy: n
                        }, !0) : m.setLayout({
                            dx: n
                        }, !0);
                        for(var b = 0; b < m.outEdges.length; b++){
                            var x = m.outEdges[b];
                            c[e.indexOf(x)] = 0;
                            var B = x.node2;
                            0 == --u[t.indexOf(B)] && h.indexOf(B) < 0 && h.push(B);
                        }
                    }
                    ++d;
                    A = h;
                    h = [];
                }
                for(p = 0; p < c.length; p++)if (1 === c[p]) throw new Error("Sankey is a DAG, the original data has cycle!");
                var C = g > d - 1 ? g : d - 1;
                l && "left" !== l && function(t, e, n, i) {
                    if ("right" === e) {
                        for(var a = [], s = t, l = 0; s.length;){
                            for(var c = 0; c < s.length; c++){
                                var u = s[c];
                                u.setLayout({
                                    skNodeHeight: l
                                }, !0);
                                for(var A = 0; A < u.inEdges.length; A++){
                                    var h = u.inEdges[A];
                                    a.indexOf(h.node1) < 0 && a.push(h.node1);
                                }
                            }
                            s = a;
                            a = [];
                            ++l;
                        }
                        r.each(t, function(t) {
                            o(t) || t.setLayout({
                                depth: Math.max(0, i - t.getLayout().skNodeHeight)
                            }, !0);
                        });
                    } else "justify" === e && function(t, e) {
                        r.each(t, function(t) {
                            o(t) || t.outEdges.length || t.setLayout({
                                depth: e
                            }, !0);
                        });
                    }(t, i);
                }(t, l, 0, C);
                f = "vertical" === s ? (a - n) / C : (i - n) / C;
                !function(t, e, n) {
                    r.each(t, function(t) {
                        var i = t.getLayout().depth * e;
                        "vertical" === n ? t.setLayout({
                            y: i
                        }, !0) : t.setLayout({
                            x: i
                        }, !0);
                    });
                }(t, f, s);
            })(t, e, n, c, u, h, d);
            (function(t, e, n, i, o, c, u) {
                var A = function(t, e) {
                    var n = [], i = "vertical" === e ? "y" : "x", o = a(t, function(t) {
                        return t.getLayout()[i];
                    });
                    return o.keys.sort(function(t, e) {
                        return t - e;
                    }), r.each(o.keys, function(t) {
                        n.push(o.buckets.get(t));
                    }), n;
                }(t, u);
                (function(t, e, n, i, a, o) {
                    var s = 1 / 0;
                    r.each(t, function(t) {
                        var e = t.length, l = 0;
                        r.each(t, function(t) {
                            l += t.getLayout().value;
                        });
                        var c = "vertical" === o ? (i - (e - 1) * a) / l : (n - (e - 1) * a) / l;
                        c < s && (s = c);
                    });
                    r.each(t, function(t) {
                        r.each(t, function(t, e) {
                            var n = t.getLayout().value * s;
                            "vertical" === o ? (t.setLayout({
                                x: e
                            }, !0), t.setLayout({
                                dx: n
                            }, !0)) : (t.setLayout({
                                y: e
                            }, !0), t.setLayout({
                                dy: n
                            }, !0));
                        });
                    });
                    r.each(e, function(t) {
                        var e = +t.getValue() * s;
                        t.setLayout({
                            dy: e
                        }, !0);
                    });
                })(A, e, n, i, o, u);
                s(A, o, n, i, u);
                for(var h = 1; c > 0; c--)l(A, h *= .99, u), s(A, o, n, i, u), g(A, h, u), s(A, o, n, i, u);
            })(t, e, u, c, i, A, h);
            (function(t, e) {
                var n = "vertical" === e ? "x" : "y";
                r.each(t, function(t) {
                    t.outEdges.sort(function(t, e) {
                        return t.node2.getLayout()[n] - e.node2.getLayout()[n];
                    });
                    t.inEdges.sort(function(t, e) {
                        return t.node1.getLayout()[n] - e.node1.getLayout()[n];
                    });
                });
                r.each(t, function(t) {
                    var e = 0, n = 0;
                    r.each(t.outEdges, function(t) {
                        t.setLayout({
                            sy: e
                        }, !0);
                        e += t.getLayout().dy;
                    });
                    r.each(t.inEdges, function(t) {
                        t.setLayout({
                            ty: n
                        }, !0);
                        n += t.getLayout().dy;
                    });
                });
            })(t, h);
        })(v, m, n, c, A, h, 0 !== r.filter(v, function(t) {
            return 0 === t.getLayout().value;
        }).length ? 0 : t.get("layoutIterations"), t.get("orient"), t.get("nodeAlign"));
    });
};
