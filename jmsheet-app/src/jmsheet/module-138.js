"use strict";
__webpack_require__.d(exports, "a", function() {
    return Be;
});
var i = require("./module-29.js"), r = ()=>i && i.__esModule ? i.default : i, a = require("./module-30.js"), o = ()=>a && a.__esModule ? a.default : a, s = require("./module-31.js"), l = ()=>s && s.__esModule ? s.default : s, c = require("./module-39.js"), u = ()=>c && c.__esModule ? c.default : c, A = require("./module-40.js"), h = ()=>A && A.__esModule ? A.default : A, d = require("./module-37.js"), f = ()=>d && d.__esModule ? d.default : d, p = require("./module-42.js"), g = ()=>p && p.__esModule ? p.default : p, v = require("./module-49.js"), m = ()=>v && v.__esModule ? v.default : v, y = require("./module-50.js"), w = ()=>y && y.__esModule ? y.default : y, b = require("./module-24.js"), B = ()=>b && b.__esModule ? b.default : b, C = require("./module-19.js"), _ = ()=>C && C.__esModule ? C.default : C, S = require("./module-16.js"), k = ()=>S && S.__esModule ? S.default : S, I = require("./module-35.js"), L = ()=>I && I.__esModule ? I.default : I, M = require("./module-1.js"), T = ()=>M && M.__esModule ? M.default : M, D = require("./module-2.js"), F = ()=>D && D.__esModule ? D.default : D, E = require("./module-8.js"), O = ()=>E && E.__esModule ? E.default : E, P = require("./module-386.js"), N = ()=>P && P.__esModule ? P.default : P, U = require("./module-26.js"), Q = ()=>U && U.__esModule ? U.default : U, R = require("./module-183.js"), H = ()=>R && R.__esModule ? R.default : R, j = require("./module-4.js"), z = ()=>j && j.__esModule ? j.default : j, V = require("./module-7.js"), G = ()=>V && V.__esModule ? V.default : V, W = require("./module-21.js"), K = ()=>W && W.__esModule ? W.default : W, q = require("./module-43.js"), X = ()=>q && q.__esModule ? q.default : q, Y = require("./module-9.js"), J = ()=>Y && Y.__esModule ? Y.default : Y, Z = require("./module-11.js"), $ = ()=>Z && Z.__esModule ? Z.default : Z, tt = require("./module-106.js"), et = ()=>tt && tt.__esModule ? tt.default : tt, nt = require("./module-34.js"), it = ()=>nt && nt.__esModule ? nt.default : nt, rt = require("./module-25.js"), at = ()=>rt && rt.__esModule ? rt.default : rt, ot = require("./module-22.js"), st = ()=>ot && ot.__esModule ? ot.default : ot, lt = require("./module-44.js"), ct = ()=>lt && lt.__esModule ? lt.default : lt, ut = require("./module-46.js"), At = ()=>ut && ut.__esModule ? ut.default : ut, ht = require("./module-387.js"), dt = ()=>ht && ht.__esModule ? ht.default : ht, ft = require("./module-0.js"), pt = require("./module-302.js"), gt = ()=>pt && pt.__esModule ? pt.default : pt, vt = require("./module-248.js"), mt = require("./module-59.js"), yt = (require("./module-55.js"), function() {
    return F()(function t(e, n, i, r) {
        T()(this, t);
        this.currentPage = e;
        this.pageMaxRowList = n;
        this.pageSizeList = i;
        this.isLastPage = r;
    }, [
        {
            key: "setHeight",
            value: function(t) {
                this.height = t;
            }
        },
        {
            key: "getHeight",
            value: function() {
                return this.height;
            }
        }
    ]);
}()), wt = require("./module-33.js"), bt = ()=>wt && wt.__esModule ? wt.default : wt, xt = require("./module-52.js"), Bt = ()=>xt && xt.__esModule ? xt.default : xt, Ct = require("./module-41.js"), _t = ()=>Ct && Ct.__esModule ? Ct.default : Ct, St = require("./module-36.js"), kt = ()=>St && St.__esModule ? St.default : St, It = require("./module-28.js"), Lt = ()=>It && It.__esModule ? It.default : It, Mt = require("./module-304.js"), Tt = ()=>Mt && Mt.__esModule ? Mt.default : Mt, Dt = require("./module-100.js"), Ft = ()=>Dt && Dt.__esModule ? Dt.default : Dt, Et = require("./module-107.js"), Ot = ()=>Et && Et.__esModule ? Et.default : Et, Pt = require("./module-206.js"), Nt = ()=>Pt && Pt.__esModule ? Pt.default : Pt, Ut = require("./module-83.js"), Qt = require("./module-82.js"), Rt = require("./module-301.js"), Ht = require("./module-56.js"), jt = require("./module-10.js"), zt = require("./module-305.js"), Vt = ()=>zt && zt.__esModule ? zt.default : zt, Gt = require("./module-214.js"), Wt = ()=>Gt && Gt.__esModule ? Gt.default : Gt, Kt = require("./module-12.js");
function qt(t, e, n) {
    var i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, r = Object(ft.b)("span").addClass("cell-content").addClass("cell-content-line").css("background-color", t).css("height", "".concat(e, "px")).css("transform", "rotate(".concat(n, "deg)")).css("transform-origin", "top");
    return i > 0 && r.css("top", "".concat(i, "px")), r;
}
function Xt(t, e) {
    var n, i = Object(ft.b)("span").addClass("cell-content").html(t || "");
    return J()(n = $()(e)).call(n, function(t) {
        i.css(t, e[t]);
    }), i;
}
var Yt = function() {
    return F()(function t(e, n, i, r) {
        var a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "#000";
        T()(this, t);
        var o = Object(ft.b)("div").addClass("jm-print-cellline"), s = n.split("|");
        if ("leftbottom" === e) {
            var l = Xt(s[0], {
                top: "1px",
                left: "2px"
            });
            if (o.child(l), 3 == s.length) {
                var c = this.getLineWidth30(i, r), u = c.lineWidth1, A = c.lineWidth2, h = c.lineDegree1, d = c.lineDegree2, f = Xt(s[1], {
                    top: "2px",
                    right: "2px"
                }), p = Xt(s[2], {
                    bottom: "1px",
                    right: "2px"
                }), g = qt(a, A, d - 180, r), v = qt(a, u, h - 180, r);
                o.children(f, p, v, g);
            } else {
                var m = this.getLineWidth45(i, r), y = m.lineWidth, w = m.lineDegree, b = Xt(s[1], {
                    bottom: "1px",
                    right: "2px"
                }), x = qt(a, y, w - 180, r);
                o.children(b, x);
            }
        } else {
            var B = Xt(s[0], {
                bottom: "1px",
                left: "2px"
            });
            if (o.child(B), 3 == s.length) {
                var C = this.getLineWidth30(i, r), _ = C.lineWidth1, S = C.lineWidth2, k = C.lineDegree1, I = C.lineDegree2, L = Xt(s[1], {
                    bottom: "2px",
                    left: 2 * i / 3 + "px"
                }), M = Xt(s[2], {
                    top: "1px",
                    right: "2px"
                }), D = qt(a, S, -1 * I), F = qt(a, _, -1 * k);
                o.children(L, M, F, D);
            } else {
                var E = this.getLineWidth45(i, r), O = E.lineWidth, P = E.lineDegree, N = Xt(s[1], {
                    top: "1px",
                    right: "2px"
                }), U = qt(a, O, -1 * P);
                o.children(N, U);
            }
        }
        this.container = o;
    }, [
        {
            key: "getContent",
            value: function() {
                return this.container;
            }
        },
        {
            key: "getLineWidth30",
            value: function(t, e) {
                var n = 2 * t / 3, i = 2 * e / 3, r = Math.round(Math.sqrt(n * n + e * e)), a = Math.round(Math.sqrt(t * t + i * i));
                return {
                    lineWidth1: r + 10,
                    lineWidth2: a + 10,
                    lineDegree1: Math.round(180 * Math.asin(n / r) / Math.PI) - 2,
                    lineDegree2: Math.round(180 * Math.asin(t / a) / Math.PI) - 2
                };
            }
        },
        {
            key: "getLineWidth45",
            value: function(t, e) {
                var n = Math.round(Math.sqrt(t * t + e * e));
                return {
                    lineWidth: n,
                    lineDegree: Math.round(180 * Math.asin(t / n) / Math.PI)
                };
            }
        }
    ]);
}(), Jt = require("./module-81.js");
function Zt(t, e) {
    var n = void 0 !== m() && w()(t) || t["@@iterator"];
    if (!n) {
        if (B()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return $t(t, e);
                var i = f()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? g()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? $t(t, e) : void 0;
            }
        }(t)) || e && t && "number" == typeof t.length) {
            n && (t = n);
            var i = 0, r = function() {};
            return {
                s: r,
                n: function() {
                    return i >= t.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: t[i++]
                    };
                },
                e: function(t) {
                    throw t;
                },
                f: r
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a, o = !0, s = !1;
    return {
        s: function() {
            n = n.call(t);
        },
        n: function() {
            var t = n.next();
            return o = t.done, t;
        },
        e: function(t) {
            s = !0;
            a = t;
        },
        f: function() {
            try {
                o || null == n.return || n.return();
            } finally{
                if (s) throw a;
            }
        }
    };
}
function $t(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}
function te(t, e) {
    var n = $()(t);
    if (r()) {
        var i = r()(t);
        e && (i = at()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function ee(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? G()(n = te(Object(r), !0)).call(n, function(e) {
            L()(t, e, r[e]);
        }) : l() ? u()(t, l()(r)) : G()(i = te(Object(r))).call(i, function(e) {
            h()(t, e, o()(r, e));
        });
    }
    return t;
}
function ne() {
    return window.devicePixelRatio || 1;
}
function ie(t) {
    return O()(t * ne(), 10);
}
function re(t) {
    if (!t) return !0;
    if ("{}" == X()(t)) return !0;
    if (t.cells) {
        if ("{}" == X()(t.cells)) return !0;
        var e, n = !0;
        return J()(e = $()(t.cells)).call(e, function(e) {
            var i = t.cells[e];
            (i.text || i.fixedTail) && (n = !1);
        }), n;
    }
    return !0;
}
function ae(t, e) {
    var n = "h" + t;
    e.addClass(n);
    this.styleMap[n + " td"] = "height: " + t + "px;";
}
function oe(t, e, n) {
    var i = this;
    if (t && bt()(t).call(t).length > 0) {
        t = bt()(t).call(t);
        var r = Object(ft.b)("img");
        r.css("width", "100%");
        r.css("height", "calc(100% - 3px)");
        r.attr("rw", e);
        r.attr("rh", n);
        this.imageStatus.push(!1);
        var a = this.imageStatus.length;
        if (r.on("load", function(t) {
            i.imageStatus[a - 1] = !0;
        }), r.on("error", function() {
            i.imageStatus[a - 1] = !0;
        }), Bt()(t).call(t, "http")) {
            var o = "?";
            st()(t).call(t, o) > 0 && (o = "&");
            r.attr("src", t + o + "time=" + (new Date).getTime());
        } else {
            var s;
            r.attr("src", z()(s = "".concat(this.localImagePre, "/")).call(s, t));
        }
        return r;
    }
    return "";
}
function se(t) {
    var e = this, n = [];
    return G()(t).call(t, function(i) {
        "string" == typeof src && (i = bt()(i).call(i));
        var r = Object(ft.b)("img");
        r.css("width", "60px");
        r.css("height", "60px");
        r.css("object-fit", "cover");
        t.length > 1 && r.css("margin", "0 4px 4px 0");
        e.imageStatus.push(!1);
        var a = e.imageStatus.length, o = function() {
            e.imageStatus[a - 1] = !0;
        };
        if (r.on("load", o), r.on("error", o), Bt()(i).call(i, "http")) {
            var s = "?";
            st()(i).call(i, s) > 0 && (s = "&");
            r.attr("src", i + s + "time=" + (new Date).getTime());
        } else {
            var l;
            r.attr("src", z()(l = "".concat(e.localImagePre, "/")).call(l, i));
        }
        n.push(r);
    }), n;
}
function le(t, e, n) {
    var i = this;
    if (t && bt()(t).call(t).length > 0) {
        var r = Object(ft.b)("img");
        r.css("width", "100%");
        r.css("height", "calc(100% - 3px)");
        r.attr("rw", e);
        r.attr("rh", n);
        this.imageStatus.push(!1);
        var a = this.imageStatus.length;
        return r.on("load", function(t) {
            i.imageStatus[a - 1] = !0;
        }), r.on("error", function() {
            i.imageStatus[a - 1] = !0;
        }), r.attr("src", t), r;
    }
    return "";
}
function ce(t, e, n) {
    t.height && (n = t.height);
    var i = "";
    (i = t.config ? ee({}, this.displayConfig[t.config]) : _t()({}, Kt.e, {
        width: e,
        height: n
    })).text = t.text;
    var r = Object(ft.b)("div").addClass("jm-print-qrcode").css("padding", "0").css("border", "none"), a = i.width;
    return a > i.height && (a = i.height), i.width = a - 4, i.height = a - 4, (a > e || a > n) && r.addClass("full"), "string" == typeof i.text && i.text.length >= 1270 && (i.correctLevel = 3), new (Vt())(r.el, i), r;
}
function ue(t, e, n) {
    t.height && (n = t.height);
    var i = "";
    (i = t.config ? ee({}, this.displayConfig[t.config]) : _t()({}, Kt.d, {
        height: n - 1
    })).barcodeContent = t.text;
    var r = document.getElementById(Kt.v);
    Wt()("#" + Kt.v, t.text, i);
    var a = r.cloneNode();
    return a.style = "display: block;width:100%;height:100%", a;
}
var Ae = function() {
    return F()(function t(e, n, i) {
        T()(this, t);
        this.layerList = e.layerList;
        delete e.layerList;
        this.json = e;
        this.data = n;
        var r = n.getPrintPaperInfo();
        this.paperDefinedWidth = r.w;
        this.leftMargin = 0;
        this.clearEmpty = i;
        this.sumWidth = 0;
        this.maxColIndex = 0;
        this.rows = JSON.parse(X()(e.rows));
        this.cols = e.cols;
        this.styles = e.styles;
        this.allRange = e.allRange;
        this.displayConfig = e.displayConfig;
        this.background = e.background;
        console.log(123, this.allRange);
        this.merges = new Rt.a;
        this.merges.setData(e.merges);
        this.defaultRowHeight = this.data.settings.row.height;
        this.defaultColWidth = this.data.settings.col.width;
        this.defaultStyle = this.data.settings.style;
        this.completeRows();
        this.styleMap = {};
        this.addDefaultStyle();
        this.table = null;
        this.tableWidth = 0;
        this.localImagePre = "";
        this.paperWidth = 0;
        this.paperHeight = 0;
        this.mergeCellMap = {};
        this.log = !1;
        this.templatePrint = !1;
        this.downLoad = n.settings.downLoadImage;
        this.lastTop = 0;
        this.columnLeftMap = {};
        this.cellPositionMap = {};
        this.imageStatus = [];
        this.imageStatus.push(!0);
        this.fixedHeadTrList = [];
        this.fixedTailTrList = [];
        this.tdRowSpanMap = {};
        this.calcPageNo = 1;
        this.tempElem = null;
    }, [
        {
            key: "getTable",
            value: function() {
                var t = this, e = this.createPage();
                return this.imageStatus.length > 1 ? new (Q())(function(n) {
                    var i = t;
                    !function t() {
                        K()(function() {
                            var r, a = !0, o = Zt(i.imageStatus);
                            try {
                                for(o.s(); !(r = o.n()).done;){
                                    var s = r.value;
                                    a = a && s;
                                }
                            } catch (t) {
                                o.e(t);
                            } finally{
                                o.f();
                            }
                            1 == a ? n(e) : t();
                        }, 1e3);
                    }();
                }) : new (Q())(function(t) {
                    t(e);
                });
            }
        },
        {
            key: "setDomainInfo",
            value: function(t, e) {
                var n = e || jt.d;
                this.localImagePre = t + n;
            }
        },
        {
            key: "setPaperInfo",
            value: function(t, e) {
                this.paperWidth = t;
                this.paperHeight = e;
            }
        },
        {
            key: "findFixedRow",
            value: function() {
                var t = this, e = this.rows, n = $()(e);
                return J()(n).call(n, function(n) {
                    var i = O()(n), r = !1, a = !1;
                    if (i || i >= 0) {
                        var o = e[n].cells;
                        if (o) for(var s = $()(o), l = 0; l < s.length; l++){
                            var c = o[s[l]];
                            if (1 == c.fixedHead) {
                                r = !0;
                                break;
                            }
                            if (1 == c.fixedTail) {
                                a = !0;
                                break;
                            }
                        }
                    }
                    if (!0 === r) {
                        var u = t.createTr(e[n], i, 0), A = u.tr, h = u.height, d = u.mergeHeight;
                        t.fixedHeadTrList.push({
                            tr: A,
                            height: h,
                            mergeHeight: d,
                            index: n
                        });
                    }
                    if (!0 === a) {
                        var f = t.createTr(e[n], i, 0), p = f.tr, g = f.height, v = f.mergeHeight;
                        t.fixedTailTrList.push({
                            tr: p,
                            height: g,
                            mergeHeight: v,
                            index: n
                        });
                    }
                }), this.getFixedInfo();
            }
        },
        {
            key: "getFixedInfo",
            value: function() {
                var t, e, n = 0, i = [], r = 0;
                return J()(t = this.fixedHeadTrList).call(t, function(t) {
                    n += t.mergeHeight;
                    i.push(t.index);
                }), J()(e = this.fixedTailTrList).call(e, function(t) {
                    n += t.mergeHeight;
                    r += t.mergeHeight;
                    i.push(t.index);
                }), {
                    fixedHeight: n,
                    fixedIndexList: i,
                    fixedTailHeight: r
                };
            }
        },
        {
            key: "isToperThenFixedHeadRow",
            value: function(t) {
                for(var e = !1, n = 0; n < this.fixedHeadTrList.length; n++){
                    var i = O()(this.fixedHeadTrList[n].index);
                    if (i && t < i) {
                        e = !0;
                        break;
                    }
                }
                return e;
            }
        },
        {
            key: "patchLine",
            value: function(t) {
                var e = $()(t), n = At()(e).call(e, function(t) {
                    return "len" === t;
                });
                if (-1 != n && kt()(e).call(e, n, 1), e.length) for(var i = 0; i < e[0]; i++)t[i] = {
                    cells: {}
                };
                return t;
            }
        },
        {
            key: "createPage",
            value: function() {
                var t = this, e = this.patchLine(this.rows);
                this.lastTop = 0;
                var n = "", i = [], r = $()(e);
                this.createFirstTr();
                var a = this.findFixedRow(), o = a.fixedHeight, s = a.fixedIndexList, l = a.fixedTailHeight, c = o, u = o, A = !1;
                return J()(r).call(r, function(a) {
                    if (st()(s).call(s, a) < 0) {
                        var h = O()(a);
                        if (h || h >= 0) {
                            var d, f = t.isToperThenFixedHeadRow(h), p = t.createTr(e[a], h, u, false), g = p.tr, v = p.height, m = p.mergeHeight, y = p.isAutoSizeRow, w = (p.isQrCodeRow, 0);
                            xs.sheet.data.printConfig.paginationShow && (w = 20);
                            var b = !A && u + w + m > t.paperHeight;
                            if (console.warn(z()(d = "行内容高度大于纸张高度会留大量空白:mergeHeight=".concat(m, ",paperHeight=")).call(d, t.paperHeight)), m > t.paperHeight) A = !0, b = !1;
                            else if (b && m > .25 * t.paperHeight) {
                                var x = at()(r).call(r, function(t) {
                                    return t > a;
                                });
                                if (Lt()(x).call(x, "len")) {
                                    var B = At()(x).call(x, function(t) {
                                        return "len" === t;
                                    });
                                    -1 != B && kt()(x).call(x, B, 1);
                                }
                                if (x.length) Tt()(x).call(x, function(t) {
                                    return re(e[+t]);
                                }) && (A = !0, b = !1);
                                else A = !0, b = !1;
                            }
                            var C = b;
                            if (!0 === b) {
                                var _ = t.paperHeight - u;
                                u = o;
                                c = o;
                                var S, k = Zt(t.fixedTailTrList);
                                try {
                                    for(k.s(); !(S = k.n()).done;){
                                        var I = S.value;
                                        n.childClone(I.tr);
                                        t.delayGetQrCode(I.tr, n.el.lastElementChild);
                                    }
                                } catch (t) {
                                    k.e(t);
                                } finally{
                                    k.f();
                                }
                                t.resetTableLastTdRowSpan(n);
                                i.push(n);
                                _ > 0 && (t.lastTop += _);
                                t.calcPageNo = t.calcPageNo + 1;
                            }
                            if (u == o && ((n = t.createTable()).child(t.createFirstTr()), t.lastTop += 1), u == c && !1 === f) {
                                var L, M = Zt(t.fixedHeadTrList);
                                try {
                                    for(M.s(); !(L = M.n()).done;){
                                        var T = L.value;
                                        n.childClone(T.tr);
                                        t.delayGetQrCode(T.tr, n.el.lastElementChild);
                                    }
                                } catch (t) {
                                    M.e(t);
                                } finally{
                                    M.f();
                                }
                            }
                            if (u += v, 1 == C && 1 == y && u > t.paperHeight) {
                                u -= t.paperHeight;
                                for(var D = 1; u > t.paperHeight;)u -= t.paperHeight * D++;
                                u > 0 && (u += l);
                            }
                            !0 === f && (c += v);
                            n.child(g);
                            t.lastTop += v;
                        }
                        if (a == r[r.length - 1]) {
                            if (t.fixedTailTrList.length && t.paperHeight > u) {
                                var F = Object(ft.b)("tr"), E = Object(ft.b)("td");
                                F.child(E);
                                var P = t.paperHeight - u - 1;
                                ae.call(t, P, F);
                                n.childClone(F);
                            }
                            var N, U = Zt(t.fixedTailTrList);
                            try {
                                for(U.s(); !(N = U.n()).done;){
                                    var Q = N.value;
                                    n.childClone(Q.tr);
                                    t.delayGetQrCode(Q.tr, n.el.lastElementChild);
                                }
                            } catch (t) {
                                U.e(t);
                            } finally{
                                U.f();
                            }
                            i.push(n);
                        }
                    }
                }), i;
            }
        },
        {
            key: "delayGetQrCode",
            value: function(t, e) {
                var n = t.el.querySelectorAll(".jm-print-qrcode"), i = e.querySelectorAll(".jm-print-qrcode");
                n.length && K()(function() {
                    G()(n).call(n, function(t, e) {
                        if (t.querySelector("img")) {
                            var n = t.querySelector("img").src, r = i[e].querySelector("img");
                            if (n) {
                                r.src = n;
                                r.style.display = "block";
                                var a = i[e].querySelector("canvas");
                                a && (a.style.display = "none");
                            }
                        }
                    });
                }, 500);
            }
        },
        {
            key: "createTable",
            value: function() {
                var t = Object(ft.b)("table");
                return t.css("border-collapse", "collapse"), t.css("table-layout", "fixed"), !1 === this.templatePrint && 1 == this.clearEmpty && t.css("margin", "0 auto"), t.attr("cellpadding", 0), t.attr("cellspacing", 0), t.css("width", this.tableWidth + "px"), t.addClass("jm-print-table"), t;
            }
        },
        {
            key: "createFirstTr",
            value: function() {
                var t = {};
                this.sumWidth = 0;
                for(var e = Object(ft.b)("tr").addClass("print-fixed-width-tr"), n = 0; n <= this.allRange.eci; n++){
                    t[n] = this.sumWidth;
                    var i = this.getCellWidth(n);
                    if (this.sumWidth += i, this.sumWidth > this.paperWidth) break;
                    this.tableWidth < this.sumWidth && (this.tableWidth = this.sumWidth);
                    this.setMaxCol(n);
                    e.child(Object(ft.b)("td").css("width", "".concat(i - 6, "px")).html(" "));
                }
                return this.resetTableLeftMargin(), this.columnLeftMap = t, e;
            }
        },
        {
            key: "resetTableLeftMargin",
            value: function() {
                var t = (this.paperDefinedWidth || 0) - (this.tableWidth || 0);
                t > 0 && (this.leftMargin = t / 2);
            }
        },
        {
            key: "setMaxCol",
            value: function(t) {
                this.maxColIndex = t;
            }
        },
        {
            key: "createTr",
            value: function(t, e, n, i) {
                var r = this, a = Object(ft.b)("tr"), o = t.cells, s = this.getTrRealHeight(t, e), l = s.height, c = s.mergeHeight, u = s.virtualHeight, A = s.isAutoSizeRow, h = s.isQrCodeRow;
                ae.call(this, l, a);
                var d, f = !1, p = 0;
                (xs.sheet.data.printConfig.paginationShow && (p = 20), n + c + p > this.paperHeight && (f = !0), !0 === i && (f = !0), o) && (this.sumWidth = 0, 0 === $()(o).length && (o = {
                    0: {}
                }), J()(d = $()(o)).call(d, function(t) {
                    var n = o[t], i = r.createTd(n, t, O()(e), f, c, f);
                    i && a.child(i);
                }));
                return u > c && (c = u), {
                    tr: a,
                    height: l,
                    mergeHeight: c,
                    isAutoSizeRow: A,
                    isQrCodeRow: h
                };
            }
        },
        {
            key: "getCellWidth",
            value: function(t) {
                var e = this.defaultColWidth;
                return this.cols[t] && (e = this.cols[t].width), e;
            }
        },
        {
            key: "addTdRowSpan",
            value: function(t, e) {
                var n = this.calcPageNo + "-" + t + "-" + e, i = this.tdRowSpanMap[n];
                i || (i = 0);
                this.tdRowSpanMap[n] = Number(i) + 1;
            }
        },
        {
            key: "initTdRowSpan",
            value: function(t, e) {
                var n = this.calcPageNo + "-" + t + "-" + e;
                this.tdRowSpanMap[n] = 0;
            }
        },
        {
            key: "resetTableLastTdRowSpan",
            value: function(t) {
                var e, n = this, i = t.el;
                J()(e = $()(this.tdRowSpanMap)).call(e, function(t) {
                    var e = i.querySelector("td[rc='" + t + "']");
                    e && e.setAttribute("rowspan", Number(n.tdRowSpanMap[t]) + 1);
                });
            }
        },
        {
            key: "createTd",
            value: function(t, e, n, i, r, a) {
                if (O()(e) > this.maxColIndex) return "";
                var o = !0, s = this.merges.getFirstIncludes(n, O()(e));
                if (s) {
                    var l = s.sri, c = s.sci;
                    if (l == n && c == e) this.initTdRowSpan(n, e);
                    else {
                        if (!(1 == i && l < n && c == e)) return Number(c) === Number(e) && (a || this.addTdRowSpan(l, c)), "";
                        if (!(t = this.getMergedRealCell(n, l, c))) return "";
                        o = !1;
                    }
                }
                var u = Object(ft.b)("td"), A = this.getCellWidth(e), h = r;
                if (t.merge) {
                    var d = t.merge;
                    d[0] && (u.attr("rowspan", d[0] + 1), a || u.attr("rc", this.calcPageNo + "-" + n + "-" + e), t.height && (h = t.height, u.css("height", h + "px")));
                    d[1] && u.attr("colspan", d[1] + 1);
                    A = this.getMergeCellWidth(A, O()(e), d);
                    !0 === o && this.mergeCell(n, e, t);
                    u.css("width", A + "px");
                }
                this.recordCellPosition(t, e, n);
                this.handleCellContent(t, u, A, h);
                var f = this.handleCellStyle(t);
                f && u.addClass(f);
                var p = this.handleLineHeight(t);
                return p && u.css("line-height", p + "px"), u;
            }
        },
        {
            key: "recordCellPosition",
            value: function(t, e, n) {
                if (t && t.virtual) {
                    var i = t.virtual, r = !1;
                    if (this.cellPositionMap[i]) {
                        var a = this.cellPositionMap[i], o = a.row;
                        e <= a.col && n >= o && (r = !0);
                    } else r = !0;
                    if (!0 === r) {
                        var s = this.columnLeftMap[e] || 0;
                        !1 === this.templatePrint && 1 == this.clearEmpty && (s += this.leftMargin);
                        var l = this.lastTop;
                        this.cellPositionMap[i] = {
                            left: s,
                            top: l,
                            row: n,
                            col: e
                        };
                    }
                }
            }
        },
        {
            key: "handleCellContent",
            value: function(t, e, n, i) {
                var r, a, o;
                if (!0 !== (null == t || null === (r = t.fillForm) || void 0 === r ? void 0 : r.hidden) && (t.text || 0 == t.text)) if ("richText" === t.display) {
                    var s = Jt.a.call(this, t.text, n, i);
                    e.child(s);
                    e.css("padding", 0);
                } else if ("img" === t.display) {
                    var l = oe.call(this, t.text, n, i);
                    if (l) {
                        var c = Object(ft.b)("p");
                        c.css("margin", 0);
                        c.css("padding", 0);
                        c.css("width", "100%");
                        c.css("height", "calc(100% - 3px)");
                        c.css("position", "relative");
                        Object(Jt.c)(l, t.imgSize);
                        c.child(l);
                        e.child(c);
                    }
                    e.css("padding", 0);
                } else if (Object(Kt.t)(t.text) && bt()(a = t.text).call(a).length && "fillForm-img" === t.display) {
                    var u = se.call(this, t.text.split(","));
                    G()(u).call(u, function(t) {
                        e.child(t);
                    });
                } else if ("base64Img" === t.display) {
                    var A = le.call(this, t.text, n, i);
                    if (A) {
                        var h = Object(ft.b)("p");
                        h.css("margin", 0);
                        h.css("padding", 0);
                        h.css("width", "100%");
                        h.css("height", "calc(100% - 3px)");
                        h.css("position", "relative");
                        Object(Jt.c)(A, t.imgSize);
                        h.child(A);
                        e.child(h);
                    }
                    e.css("padding", 0);
                } else if ("qrcode" === t.display) {
                    var d = ce.call(this, t, n, i);
                    d && e.child(d);
                    e.css("padding", "2px");
                } else if ("barcode" === t.display) {
                    var f = ue.call(this, t, n, i);
                    f && e.child(f);
                    e.css("padding", "2px");
                } else if (t.lineStart && bt()(o = t.text + "").call(o).length > 0) {
                    var p = this.getCellColor(t), g = new Yt(t.lineStart, t.text, n, i, p);
                    e.child(g.getContent());
                    e.css("padding", 0);
                } else {
                    var v = this.formatCell(t), m = this.getCellConfigStyle(t), y = _t()({}, m.font);
                    y.size = Object(Ut.c)(y.size);
                    "string" == typeof v && (v = v.replace(/\s/g, "&nbsp;"));
                    e.html(v);
                }
            }
        },
        {
            key: "getMergedRealCell",
            value: function(t, e, n) {
                var i = this.mergeCell(e, n), r = t - e, a = i.merge, o = ee({}, i);
                return o.merge = [
                    a[0] - r,
                    a[1]
                ], o;
            }
        },
        {
            key: "getLayerHeight",
            value: function(t) {
                var e = 0;
                if (this.layerList && this.layerList.length > 0) {
                    var n, i = Zt(this.layerList);
                    try {
                        for(i.s(); !(n = i.n()).done;){
                            e = n.value.height;
                            break;
                        }
                    } catch (t) {
                        i.e(t);
                    } finally{
                        i.f();
                    }
                }
                return e || 0;
            }
        },
        {
            key: "getRealRowsHeight",
            value: function(t, e, n) {
                var i, r, a, o;
                this.tempElem || (this.tempElem = document.createElement("p"), document.body.appendChild(this.tempElem));
                this.tempElem.innerHTML = t.text;
                var s = this.getCellConfigStyle(t), l = _t()({}, s.font);
                l.size = Object(Ut.c)(l.size);
                var c = "break-all";
                c = "string" == typeof (null == t ? void 0 : t.text) && /^(?=.*[A-Za-z])[A-Za-z0-9\s-]+$/.test(t.text) ? "break-word" : "break-all";
                var u = null !== (i = null === (r = this.cols[n]) || void 0 === r ? void 0 : r.width) && void 0 !== i ? i : this.data.cols.width;
                return this.tempElem.style = z()(a = z()(o = "width:".concat(u - 4, "px;word-break:")).call(o, c, ";line-height:1.1;font-size:")).call(a, l.size, "px;opaciy:0;pointer-events:none;"), this.tempElem.offsetHeight;
            }
        },
        {
            key: "getTrRealHeight",
            value: function(t, e) {
                var n = this, i = t.cells, r = t.height;
                r || (r = this.defaultRowHeight);
                var a = r, o = 0, s = !1, l = !1;
                if (i) {
                    var c, u = !1;
                    J()(c = $()(i)).call(c, function(t) {
                        var c = i[t];
                        if (c) {
                            if ("barcode" != c.display && "qrcode" != c.display || (l = !0), c.display && c.merge) if ("qrcode" == c.display) {
                                var A = n.displayConfig[c.config];
                                A && A.height && A.height > a && (a = A.height);
                            } else c.height > a && (a = c.height);
                            var h;
                            if (c.virtual && (o = n.getLayerHeight(c.virtual)), 0 == u) n.getCellConfigStyle(c).border && (u = !0);
                            if (c.style && c.text && c.text.length > 50) !0 === n.getCellConfigStyle(c).textwrap && (s = !0);
                            if (null != c && c.fillForm && (Object(Kt.t)(c.text) || Object(Kt.p)(c.text))) if (Lt()(h = [
                                "JUploadImage"
                            ]).call(h, c.fillForm)) {
                                if (Object(Kt.t)(c.text)) {
                                    var d, f, p = c.text.split(","), g = null !== (d = null === (f = n.cols[colIndex]) || void 0 === f ? void 0 : f.width) && void 0 !== d ? d : n.data.cols.width - 4, v = 65 * (65 * p.length % g);
                                    v > r && (r = v);
                                }
                            } else {
                                var m = n.getRealRowsHeight(c, e, t);
                                m > r && (r = m);
                            }
                        }
                    });
                    1 == u && (r = O()(r), a = O()(a));
                }
                return {
                    height: r,
                    mergeHeight: a,
                    virtualHeight: o,
                    isAutoSizeRow: s,
                    isQrCodeRow: l
                };
            }
        },
        {
            key: "getMergeCellWidth",
            value: function(t, e, n) {
                for(var i = t, r = n[1], a = this.defaultColWidth, o = 1; o <= r; o++){
                    var s = e + o;
                    this.cols[s] && (a = this.cols[s].width);
                    i += a;
                }
                return i;
            }
        },
        {
            key: "getCellConfigStyle",
            value: function(t) {
                var e = t && void 0 !== t.style ? this.styles[t.style] : {};
                return Qt.a.merge(this.defaultStyle, e);
            }
        },
        {
            key: "handleLineHeight",
            value: function(t) {
                var e = this.getCellConfigStyle(t);
                if (!0 === e.textwrap) {
                    var n = _t()({}, e.font).size || 10;
                    return (n = Object(Ut.c)(n)) + 2;
                }
                return "";
            }
        },
        {
            key: "handleCellStyle",
            value: function(t) {
                var e, n = this, i = "", r = this.getCellConfigStyle(t);
                void 0 !== r.border && J()(e = $()(r.border)).call(e, function(t) {
                    i += n.handleCellBorder(t, r.border[t]);
                });
                var a = _t()({}, r.font);
                if (a.size = Object(Ut.c)(a.size), i += "font:" + (a.italic ? "italic" : "") + " " + (a.bold ? "bold" : "") + " " + a.size + "px " + a.name + ";", r.color && (i += "color:" + r.color + ";"), r.bgcolor && "#fff" != r.bgcolor && "#ffffff" != r.bgcolor && (i += "background-color:" + r.bgcolor + ";"), r.underline && (i += "text-decoration:underline;"), r.strike && (i += "text-decoration:line-through;"), r.align && (i += "text-align:" + r.align + ";"), r.valign && (i += "vertical-align:" + r.valign + ";"), !0 === r.textwrap || null != t && t.fillForm ? "string" == typeof (null == t ? void 0 : t.text) && /^(?=.*[A-Za-z])[A-Za-z0-9\s-]+$/.test(t.text) ? i += "word-break:break-word" : i += "word-break:break-all" : i += "white-space:nowrap;overflow: hidden;", i.length > 0) {
                    var o = "jm-print-" + (t && void 0 !== t.style ? t.style : "default");
                    return this.styleMap[o] = i, o;
                }
                return i;
            }
        },
        {
            key: "getCellColor",
            value: function(t) {
                var e = this.getCellConfigStyle(t);
                return e.color ? e.color : "";
            }
        },
        {
            key: "handleCellBorder",
            value: function(t, e) {
                var n = "", i = e[0], r = e[1], a = ne() - .5;
                return "medium" === i ? (a = ie(2) - .5, i = "solid") : "thick" === i ? (a = ie(3), i = "solid") : "dashed" === i ? i = "dashed" : "dotted" === i ? i = "dotted" : "double" === i ? i = "double" : "thin" === i && (a = ne() - .5, i = "solid"), n += "border-" + t + "-style:" + (i || "solid") + ";", n += "border-" + t + "-width:" + a + "px;", n += "border-" + t + "-color:" + r + ";";
            }
        },
        {
            key: "formatCell",
            value: function(t) {
                var e = t.text;
                if (e || 0 == e) {
                    var n, i = function(t) {
                        t += "";
                        var e = 0, n = new RegExp("^\\s+", "g").exec(t);
                        if (null != n) {
                            var i = n[0];
                            t = t.replace(i, "");
                            e = i.length;
                        }
                        return {
                            text: t,
                            space: e
                        };
                    }(e), r = i.text, a = i.space;
                    e = r;
                    var o = this.getCellConfigStyle(t);
                    if (o.format) if ("number" == o.format) e = t.decimalPlaces || 0 === t.decimalPlaces || "0" === t.decimalPlaces ? Object(Ht.c)(e, t.decimalPlaces) : Ht.b[o.format].render(e);
                    else {
                        var s;
                        if (t.decimalPlaces || 0 === t.decimalPlaces) {
                            if (!Ft()(Number(e)) && "" != bt()(s = String(e)).call(s)) {
                                var l = t.decimalPlaces;
                                "percent" == o.format && (l = +t.decimalPlaces + 2);
                                e = Object(Ht.c)(e, l);
                            }
                        }
                        e = Ht.b[o.format].render(e);
                    }
                    for(; a > 0;)e = "&nbsp;" + e, a--;
                    st()(n = e + "").call(n, "\n") >= 0 && (e = (e + "").replace(/\n/g, "<br/>"));
                }
                return e;
            }
        },
        {
            key: "completeRows",
            value: function() {
                for(var t = this, e = !0 === this.clearEmpty ? this.allRange.sri : 0, n = [], i = function(e) {
                    var i = t.rows[e];
                    if (re(i)) n.push(e);
                    else {
                        var r = at()(n).call(n, function(t) {
                            return O()(t) > O()(e);
                        });
                        n = r;
                    }
                    i || (t.rows[e] = {});
                    t.completeCols(t.rows[e], e);
                }, r = e; r <= this.allRange.eri; r++)i(r);
                var a, o = Zt(n);
                try {
                    for(o.s(); !(a = o.n()).done;){
                        var s = a.value;
                        delete this.rows[s];
                    }
                } catch (t) {
                    o.e(t);
                } finally{
                    o.f();
                }
            }
        },
        {
            key: "completeCols",
            value: function(t, e) {
                t.cells || (t.cells = {});
                for(var n = this.allRange.sci; n <= this.allRange.eci; n++){
                    t.cells[n] || (t.cells[n] = {
                        text: ""
                    });
                }
                if (t.cells && !1 === this.clearEmpty) for(var i = $()(t.cells)[0]; i > 0;)t.cells[--i] = {
                    text: ""
                };
            }
        },
        {
            key: "mergeCell",
            value: function(t, e, n) {
                var i, r = z()(i = "row".concat(t, "col")).call(i, e);
                if (!n) return this.mergeCellMap[r];
                this.mergeCellMap[r] = n;
            }
        },
        {
            key: "addDefaultStyle",
            value: function() {
                this.styleMap["jm-print-qrcode.full img"] = "width:100%;height:100%;position: absolute;";
                this.styleMap["jm-print-qrcode"] = "width:100%;height:100% !important;display:inline-block;position: relative;";
                this.styleMap["assist-middle-span"] = "display: inline-block;vertical-align: middle;height: calc(100% + 1px);";
                this.styleMap["jm-print-table td"] = "padding-right:1px;padding-left:3px;line-height:1;";
                this.styleMap["jm-print-pageContent"] = "width:fit-content;";
                this.styleMap["jm-print-pagination"] = "font-size:12px;height:12px;margin:0;text-align:right;line-height:1;position:absolute;width:100%;left:0;bottom:2px;";
                this.styleMap["jm-print-pageWrap"] = "page-break-after:always;";
                this.styleMap["jm-print-footer"] = this.styleMap["jm-print-header"] = 'font-size:11px;font-family: "SimSun", "宋体", serif;position:relative;';
                this.styleMap["jm-print-hf-text"] = "position:absolute;width:100%;line-height:1;";
            }
        },
        {
            key: "getHtmlHeadStyle",
            value: function() {
                var t, e, n = this, i = "";
                return J()(t = $()(this.styleMap)).call(t, function(t) {
                    var e;
                    i += z()(e = ".".concat(t, "{\n                ")).call(e, n.styleMap[t], "\n            }\r\n");
                }), J()(e = $()(this.styleMap)).call(e, function(t) {
                    var e, r;
                    Lt()(e = [
                        "jm-print-pageContent",
                        "jm-print-pagination",
                        "jm-print-pageWrap",
                        "jm-print-footer",
                        "jm-print-header",
                        "jm-print-hf-text"
                    ]).call(e, t) || st()(t).call(t, "jm-print-container") < 0 && (i += z()(r = ".".concat(t, " div{\n                    ")).call(r, n.styleMap[t], "\n                }\r\n"));
                }), i += this.addCellLineStyle();
            }
        },
        {
            key: "addCellLineStyle",
            value: function() {
                return ".jm-print-cellline{\n            position:relative;\n            width:100% !important;\n            height:100% !important;\n            margin:0 !important;\n            padding:0 !important;\n            border:none !important;\n            background:none !important;\n            display:inline-block;\n        }.jm-print-cellline .cell-content{\n            position:absolute;\n            margin:0;\n            padding:0;\n            border:none;\n            background:none;\n            height:auto;\n            display:inline-block;\n        }.jm-print-cellline .cell-content-line{\n            width:1px;\n            top:0;\n            left:0;\n        }";
            }
        },
        {
            key: "addTableContainerBackground",
            value: function(t) {
                if (this.background) {
                    var e, n, i = "", r = this.background, a = r.width, o = r.height, s = r.path, l = Ot()(r), c = "";
                    if (0 == st()(s).call(s, "http")) c = 'url("'.concat(s, '")');
                    else c = z()(e = 'url("'.concat(this.localImagePre)).call(e, s, '")');
                    if (i += "background-image:".concat(c, ";"), a && o) i += z()(n = "background-size:".concat(a, "px ")).call(n, o, "px;");
                    else i += a && !o ? "background-size:".concat(a, "px;") : !a && o ? "background-size:auto ".concat(o, "px;") : "background-size:auto;";
                    l && (i += "background-repeat: ".concat(l, ";"));
                    this.styleMap["jm-print-container"] = i;
                    t.classList.add("jm-print-container");
                }
            }
        },
        {
            key: "isTemplatePrint",
            value: function() {
                this.templatePrint = !0;
            }
        },
        {
            key: "createLayerImage",
            value: function() {
                var t = this, e = [], n = function(e) {
                    return new (Q())(function(n) {
                        console.log("layer.id" + e.id);
                        var i = t.cellPositionMap[e.id];
                        if (i && !0 !== e.isBackend) {
                            var r = i.top, a = i.left, o = (e.offsetX && e.offsetX, e.offsetY ? e.offsetY : 0);
                            e.getPrintImage(t.downLoad).then(function(t) {
                                t.style.position = "absolute";
                                t.style.left = "".concat(a, "px");
                                t.style.top = "".concat(r + Nt()(o), "px");
                                t.style.zIndex = 1;
                                n(t);
                            });
                        } else n();
                    });
                };
                if (this.layerList && this.layerList.length > 0) {
                    var i, r = Zt(this.layerList);
                    try {
                        for(r.s(); !(i = r.n()).done;){
                            var a = i.value;
                            a && e.push(n(a));
                        }
                    } catch (t) {
                        r.e(t);
                    } finally{
                        r.f();
                    }
                }
                return Q().all(e);
            }
        }
    ]);
}(), he = require("./module-306.js"), de = require("./module-307.js"), fe = ()=>de && de.__esModule ? de.default : de, pe = require("./module-45.js");
function ge(t, e) {
    var n = void 0 !== m() && w()(t) || t["@@iterator"];
    if (!n) {
        if (B()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return ve(t, e);
                var i = f()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? g()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? ve(t, e) : void 0;
            }
        }(t)) || e && t && "number" == typeof t.length) {
            n && (t = n);
            var i = 0, r = function() {};
            return {
                s: r,
                n: function() {
                    return i >= t.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: t[i++]
                    };
                },
                e: function(t) {
                    throw t;
                },
                f: r
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a, o = !0, s = !1;
    return {
        s: function() {
            n = n.call(t);
        },
        n: function() {
            var t = n.next();
            return o = t.done, t;
        },
        e: function(t) {
            s = !0;
            a = t;
        },
        f: function() {
            try {
                o || null == n.return || n.return();
            } finally{
                if (s) throw a;
            }
        }
    };
}
function ve(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}
function me(t, e) {
    var n = $()(t);
    if (r()) {
        var i = r()(t);
        e && (i = at()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function ye(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? G()(n = me(Object(r), !0)).call(n, function(e) {
            L()(t, e, r[e]);
        }) : l() ? u()(t, l()(r)) : G()(i = me(Object(r))).call(i, function(e) {
            h()(t, e, o()(r, e));
        });
    }
    return t;
}
var we = "jeecg_print_ty";
function be() {
    var t = this.data, e = this.canvas, n = this.win, i = e.getContext("2d").getImageData(0, 0, e.width, e.height), r = t.getRealPrintSize(), a = r.width, o = r.height, s = a * window.devicePixelRatio * this.maxDegree, l = o * window.devicePixelRatio * this.maxDegree, c = n.document.createElement("canvas");
    c.height = l * window.devicePixelRatio;
    c.width = s * window.devicePixelRatio;
    var u = c.getContext("2d");
    return c.style.height = o + "px", c.style.width = a + "px", u.putImageData(i, 0, 0, 0, 0, c.width, c.height), e;
}
function xe() {
    var t = this.data, e = this.canvas, n = this.win, i = e.getContext("2d").getImageData(0, 0, e.width, e.height), r = t.getRealPrintSize(), a = r.width, o = r.height, s = a * window.devicePixelRatio * this.maxDegree, l = o * window.devicePixelRatio * this.maxDegree, c = n.document.createElement("canvas");
    c.height = l;
    c.width = s;
    var u = c.getContext("2d");
    return c.style.height = o + "px", c.style.width = a + "px", u.putImageData(i, 0, 0, 0, 0, s, l), c;
}
var Be = function() {
    function t(e, n, i, r) {
        T()(this, t);
        this.rpbar = e;
        this.type = i;
        this.data = n;
        this.highDefinition = !0;
        this.maxDegree = n.printDegree;
        r || this.init();
        this.queryParam = "";
        this.layerList = [];
        this.printPage = -1;
        this.pageModel = {};
        this.hasCellLayer = !1;
        this.addPrintTempImage();
    }
    return F()(t, [
        {
            key: "init",
            value: function() {
                var t = this.createWin();
                t.doc.open();
                t.doc.write("<html>\n                     <head>\n                       <title></title>\n                     </head>\n                    <body style='margin:0'>\n                    </body>\n                </html>");
                t.doc.close();
                this.win = t.contentWindow || t;
                this.doc = t.doc;
            }
        },
        {
            key: "addQueryParam",
            value: function(t) {
                var e = this.data;
                return this.queryParam = ye({}, t), e.settings.count && (this.queryParam.pageSize = e.settings.count), this;
            }
        },
        {
            key: "renderCanvas",
            value: function(t) {
                var e = this.data, n = this.type, i = this.rpbar, r = window.document.createElement("canvas");
                this.canvas = r;
                var a = new vt.a({
                    rpbar: i
                }, r, e);
                return a.changePrintStatus(this.highDefinition), "backend" === n ? a.renderBackend(this.layerList, t) : "screen" === n ? a.renderOnePage("print", this.hasCellLayer) : "multi" === n ? a.renderOnePage() : "screen-pdf" === n && a.renderOnePage("pdf");
            }
        },
        {
            key: "print2020",
            value: function(t, e) {
                this.printLoading(!0);
                this.layerList = t;
                this.hasCellLayer = e;
                this.data;
                var n = this.type;
                N()(t).call(t, function(t) {
                    return t.isBackend;
                }) ? this.printBackend() : "screen" === n ? this.printOnePage() : this.printMultiPage();
            }
        },
        {
            key: "createPringDiv",
            value: function() {
                var t = this.win, e = this.data, n = t.document.createElement("div"), i = e.getPrintPaperInfo(), r = (i.w, i.h, i.fullWidth), a = i.fullHeight;
                return n.style.minHeight = "".concat(a, "px"), n.style.overflowX = "hidden", n.style.width = "".concat(r, "px"), n.style.textAlign = "center", n.style.position = "relative", n;
            }
        },
        {
            key: "printBackend",
            value: function() {
                var t = this, e = this.doc, n = this.win, i = e.createElement("style");
                i.innerHTML = "\n                @media print{\n                    @page{\n                    margin: 0cm;\n                    }\n                }\n             ";
                e.head.appendChild(i);
                this.type = "backend";
                this.renderCanvas(!1).then(function(i) {
                    var r = i.width, a = i.height, o = t.win.document.createElement("div");
                    o.style.height = "".concat(r, "px");
                    o.style.width = "".concat(a, "px");
                    o.style.textAlign = "center";
                    var s = be.call(t);
                    e.body.appendChild(o);
                    o.appendChild(s);
                    t.printLoading(!1);
                    n.print();
                }).catch(function() {
                    console.error("printBackend获取需要打印的canvas出现问题");
                });
            }
        },
        {
            key: "pdf2020",
            value: function(t, e) {
                this.layerList = t;
                N()(t).call(t, function(t) {
                    return t.isBackend;
                }) ? this.pdfBackend(e) : this.pdfMultiPage(t, e);
            }
        },
        {
            key: "printOnePage",
            value: function() {
                var t = this, e = this.layerList;
                this.renderCanvas().then(function(n) {
                    return t.addPrintPageStyle(), t.renderLayers(e, n);
                }).then(function() {
                    var e = xe.call(t, !0);
                    t.doPrint(e);
                }).catch(function(t) {
                    console.error("获取需要打印的canvas出现问题", t);
                });
            }
        },
        {
            key: "getSingleCanvasForMultiPage",
            value: function() {
                var t = this;
                return this.preHandleLayer(), new (Q())(function(e) {
                    t.renderCanvas().then(function(e) {
                        return t.renderLayersForMultiPage(t.layerList, e);
                    }).then(function() {
                        e(t.canvas);
                    }).catch(function() {
                        console.error("获取多页打印的单个Canvas");
                    });
                });
            }
        },
        {
            key: "canvasToPdf",
            value: function(t, e) {
                var n = this.data, i = new Image;
                i.src = t.toDataURL();
                var r = {
                    unit: "pt",
                    orientation: "p"
                }, a = n.settings.pdfCompress;
                r.compress = a;
                i.onload = function() {
                    i.width > i.height && (r.orientation = "l");
                    r.format = [
                        i.width + 50,
                        i.height + 50
                    ];
                    var t = new (gt())(r);
                    t.addImage(i, "JPEG", 25, 25, i.width, i.height);
                    t.save(e);
                };
            }
        },
        {
            key: "pdfAllPromise",
            value: function(t, e, n) {
                var i = this, r = this.doc, a = this.data, o = {
                    unit: "pt",
                    orientation: "p"
                }, s = a.settings.pdfCompress;
                o.compress = s;
                var l = "";
                Q().all(t).then(function(t) {
                    a.printPaperHeight;
                    for(var c = a.printConfig, u = H()(t).call(t), A = u.length, h = 0, d = function(t) {
                        if (c.paginationShow) {
                            var a, d = u[t], f = u[t].getContext("2d");
                            f.font = "12px Arial";
                            f.textAlign = "center";
                            f.textBaseline = "top";
                            var p = d.width / 2;
                            "left" == c.paginationLocation ? (p = 0, f.textAlign = "left") : "right" == c.paginationLocation && (p = d.width, f.textAlign = "right");
                            f.fillText(z()(a = "".concat(++h, "/")).call(a, A), p, d.height - 12);
                        }
                        var g = i.rePaintingPdf(u[t], n[t]), v = c.watermarkShow, m = c.watermarkColor, y = void 0 === m ? "#E71414" : m, w = c.watermarkText, b = void 0 === w ? "" : w, x = c.rotationAngle, B = c.fontsize, C = void 0 === B ? 20 : B;
                        v && b && Object(Kt.a)({
                            cxt: g.getContext("2d"),
                            text: b,
                            color: Object(Kt.n)(y, .5),
                            boxW: g.width,
                            boxH: g.height,
                            fontSize: C,
                            angle: x,
                            hSpacing: 200,
                            vSpacing: 150
                        });
                        r.body.appendChild(g);
                        var _ = new Image;
                        _.src = g.toDataURL();
                        _.style.width = g.style.width;
                        _.style.height = g.style.height;
                        _.onload = function() {
                            var n, r, a = O()(_.style.width.replace("px", "")), c = O()(_.style.height.replace("px", ""));
                            n = a;
                            r = c;
                            l || (g.width > g.height && (o.orientation = "l"), o.format = [
                                O()(n) + 50,
                                O()(r) + 50
                            ], l = new (gt())(o));
                            window.devicePixelRatio;
                            t >= 1 && l.addPage();
                            !0 === s ? l.addImage(_, "JPEG", 25, 25, n, r, "", "FAST") : l.addImage(_, "JPEG", 25, 25, n, r);
                            t === u.length - 1 && (i.vm && i.vm.$Spin.hide(), l.save(e));
                        };
                    }, f = 0; f < u.length; f++)d(f);
                });
            }
        },
        {
            key: "printCanvasToImage",
            value: function(t, e) {
                var n = this;
                this.printLoading(!0);
                this.addPrintTableStyle("* {margin:0;padding:0;}");
                this.doc;
                var i = this.data, r = 0, a = [], o = 0;
                function s(t) {
                    i.printPaperHeight;
                    var e = i.printConfig;
                    if (++o == r) {
                        var n = 0, s = a.length, l = i.getPrintPaperInfo(), c = l.fullWidth, u = l.fullHeight, A = l.layout, h = a[0], d = (h.width, h.height, c), f = e.marginX, p = e.marginY;
                        x.spreadsheet.isZoomPrint ? (t && "landscape" === A || !t && "portrait" === A ? (d = c, u) : (d = u, c), t && (f = e.marginY, p = e.marginX)) : "landscape" === A && (f = e.marginY, p = e.marginX);
                        var g = Object(ft.b)("div", "main").attr("style", "width:".concat(d, "px;position:relative;"));
                        G()(a).call(a, function(t) {
                            var i, r, a, o, l, c, u, A, h, d, v, m = Object(ft.b)("div").addClass("jm-print-pageWrap");
                            e.headerFooterShow ? m.attr("style", z()(r = "margin-left:".concat(Object(Kt.k)(null !== (a = f) && void 0 !== a ? a : 0), "px;margin-right:")).call(r, Object(Kt.k)(null !== (o = f) && void 0 !== o ? o : 0), "px;")) : m.attr("style", z()(l = z()(c = z()(u = "margin-left:".concat(Object(Kt.k)(null !== (A = f) && void 0 !== A ? A : 0), "px;margin-right:")).call(u, Object(Kt.k)(null !== (h = f) && void 0 !== h ? h : 0), "px;margin-top:")).call(c, Object(Kt.k)(null !== (d = p) && void 0 !== d ? d : 0), "px;padding-bottom:")).call(l, Object(Kt.k)(null !== (v = p) && void 0 !== v ? v : 0), "px;"));
                            var y = Object(ft.b)("div").addClass("jm-print-pageContent").attr("style", z()(i = "position:relative;width:".concat(t.width, "px;height:")).call(i, t.height, "px;display:flex;align-items:center;justify-content:center;"));
                            if (x.spreadsheet.isAllZoomPrint && (t.width > t.naturalWidth && (t.width = t.naturalWidth), t.height > t.naturalHeight && (t.height = t.naturalHeight)), y.el.appendChild(t), e.paginationShow) {
                                var w, b = Object(ft.b)("p").addClass("jm-print-pagination").attr("style", "text-align:".concat("middle" == e.paginationLocation ? "center" : e.paginationLocation, ";"));
                                b.html(z()(w = "".concat(++n, "/")).call(w, s));
                                y.child(b);
                            }
                            if (e.headerFooterShow) {
                                var B, C = e.headerLocation, _ = void 0 === C ? "middle" : C, S = e.headerText, k = void 0 === S ? "" : S, I = e.footerLocation, L = void 0 === I ? "right" : I, M = e.footerText, T = void 0 === M ? "" : M, D = Object(Kt.k)(null !== (B = p) && void 0 !== B ? B : 0), F = Object(ft.b)("div").addClass("jm-print-header").attr("style", "height:".concat(D, "px;")), E = Object(ft.b)("div").addClass("jm-print-hf-text").attr("style", "text-align:".concat("middle" === _ ? "center" : _, ";bottom: 2px;")).html("".concat(k));
                                F.child(E);
                                var O = Object(ft.b)("div").addClass("jm-print-footer").attr("style", "height:".concat(D, "px;")), P = Object(ft.b)("div").addClass("jm-print-hf-text").attr("style", "text-align:".concat("middle" === L ? "center" : L, "; top:2px;")).html("".concat(T));
                                O.child(P);
                                m.child(F);
                                m.child(y);
                                m.child(O);
                            }
                            !e.headerFooterShow && m.child(y);
                            g.child(m);
                        });
                        (function(t, e) {
                            var n = "jm-report-printtable";
                            if (!e.getElementById(n)) {
                                var i = e.createElement("style");
                                i.id = n;
                                i.innerHTML = t;
                                e.head.appendChild(i);
                            }
                        })('\n               .jm-print-pageWrap {width:fit-content;}\n               .jm-print-pageContent {width:fit-content;}\n               .jm-print-footer,.jm-print-header {font-size:11px;font-family: "SimSun", "宋体", serif;position:relative;overflow:hidden;}\n               .jm-print-hf-text {position:absolute;width:100%;line-height:1;}\n               .jm-print-pagination {font-size:12px;height:12px;margin:0;text-align:right;line-height:1;position:absolute;width:100%;left:0;bottom:2px;}\n               ', this.doc);
                        this.doc.body.appendChild(g.el);
                        this.printLoading(!1);
                        this.win.print();
                        K()(function() {
                            delete x.spreadsheet.isZoomPrint;
                            delete x.spreadsheet.isAllZoomPrint;
                        }, 0);
                    }
                }
                Q().all(t).then(function(t) {
                    i.printPaperHeight;
                    i.printConfig;
                    var o = H()(t).call(t);
                    r = o.length;
                    o.length;
                    for(var l, c, u = "auto", A = function(t) {
                        var r = n.rePaintingPdf(o[t], e[t]);
                        if (0 == t) {
                            l = r.width > r.height;
                            var A = n.doc.head.querySelectorAll("style");
                            if (G()(A).call(A, function(t) {
                                t.parentNode.removeChild(t);
                            }), x.spreadsheet.isAllZoomPrint) {
                                var h = i.getPrintPaperInfo().layout;
                                n.addPrintPageStyle({
                                    direction: h
                                });
                            } else n.addPrintPageStyle({
                                direction: l ? "landscape" : "portrait"
                            });
                        }
                        var d = new Image;
                        d.src = r.toDataURL("image/webp", 1);
                        console.log(r.toDataURL("image/webp", 1));
                        d.onload = function() {
                            var e = n.data, i = (e.printPaperHeight, e.printPaperWidth, e.getPrintPaperInfo, e.getPrintPaperInfo()), r = i.layout, a = i.w, o = i.h, A = a, h = o;
                            if (x.spreadsheet.isZoomPrint && (l && "landscape" === r || !l && "portrait" === r ? (A = a, h = o) : (A = o, h = a)), d.width = A, d.height = h, x.spreadsheet.isZoomPrint) {
                                d.style.objectFit = "contain";
                                var f = n.getImageSize({
                                    container: {
                                        width: d.width,
                                        height: d.height
                                    },
                                    image: {
                                        width: d.naturalWidth,
                                        height: d.naturalHeight
                                    },
                                    size: "contain"
                                });
                                0 != t && "number" == typeof u && d.naturalWidth < c.width && (d.style.objectPosition = u + "px", u = "auto");
                                u = f.width <= d.width ? (d.width - f.width) / 2 : "auto";
                                c = {
                                    width: d.naturalWidth,
                                    height: d.naturalHeight
                                };
                            }
                            s.call(n, l);
                        };
                        a.push(d);
                    }, h = 0; h < o.length; h++)A(h);
                });
            }
        },
        {
            key: "getImageSize",
            value: function(t) {
                var e = ({
                    cover: function(t, e) {
                        return Math.max(t, e);
                    },
                    contain: function(t, e) {
                        return Math.min(t, e);
                    }
                })[t.size](t.container.width / t.image.width, t.container.height / t.image.height);
                return {
                    width: t.image.width * e,
                    height: t.image.height * e
                };
            }
        },
        {
            key: "addPrintPageStyle",
            value: function() {
                var t = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).direction, e = "jm-report-printstyle", n = this.data, i = this.doc;
                if (!i.getElementById(e)) {
                    var r, a = n.getPrintPaperInfo(), o = a.type, s = (a.mx, a.my, a.layout), l = i.createElement("style");
                    l.id = e;
                    n.printConfig.isBackend;
                    l.innerHTML = z()(r = "\n               @media print{\n                 body{\n                    -webkit-print-color-adjust:exact;\n                    -moz-print-color-adjust:exact;\n                    -ms-print-color-adjust:exact;\n                    print-color-adjust:exact;\n                  }\n               }\n               @page{\n                   size: ".concat(o, " ")).call(r, t || s, ";\n                   margin: 0;\n               }\n            ");
                    i.head.appendChild(l);
                }
            }
        },
        {
            key: "addPrintTableStyle",
            value: function(t) {
                var e = "jm-report-printtable", n = this.doc;
                if (!n.getElementById(e)) {
                    var i = n.createElement("style");
                    i.id = e;
                    i.innerHTML = t;
                    n.head.appendChild(i);
                }
            }
        },
        {
            key: "createWin",
            value: function() {
                var t = void 0;
                try {
                    var e = document.getElementById(we);
                    e && e.parentNode.removeChild(e);
                    t = window.document.createElement("iframe");
                    window.document.body.appendChild(t);
                    t.style.border = "0px";
                    t.style.position = "absolute";
                    t.style.overflow = "auto";
                    t.style.width = "0px";
                    t.style.height = "0px";
                    t.style.right = "0px";
                    t.style.top = "0px";
                    t.setAttribute("id", we);
                    t.setAttribute("src", (new Date).getTime());
                    t.doc = null;
                    t.onload = function() {
                        console.log("oniframeloadok");
                    };
                    t.doc = t.contentDocument ? t.contentDocument : t.contentWindow ? t.contentWindow.document : t.document;
                } catch (t) {
                    console.log("创建iframe错误", t.toString());
                }
                return null == t.doc && console.log("错误。iframe.doc不存在"), t;
            }
        },
        {
            key: "createNewWindow",
            value: function() {
                var t = window.open();
                return {
                    contentWindow: t,
                    doc: t.document
                };
            }
        },
        {
            key: "printLoading",
            value: function(t) {
                "function" == typeof Vue && (this.vm || (this.vm = new Vue), !0 === t ? this.vm.$Spin.show() : this.vm.$Spin.hide());
            }
        },
        {
            key: "setExistWin",
            value: function(t) {
                if (this.win = t.win, this.doc = t.doc, this.layerList = [], t.layerList && t.layerList.length > 0) {
                    var e, n = ge(t.layerList);
                    try {
                        for(n.s(); !(e = n.n()).done;){
                            var i = e.value;
                            i.setRendered(!1);
                            this.layerList.push(i);
                        }
                    } catch (t) {
                        n.e(t);
                    } finally{
                        n.f();
                    }
                }
                return this.printPage = t.printPage, this.pageModel = t.pageModel, this;
            }
        },
        {
            key: "notHD",
            value: function() {
                return this.highDefinition = !1, this;
            }
        },
        {
            key: "rePaintingPdf",
            value: function(t, e) {
                this.data;
                var n = t.getContext("2d"), i = e.data.getRealPdfSize(), r = i.width, a = i.height;
                x.spreadsheet.isAllZoomPrint && (a = t.height, r = t.width);
                var o = r * window.devicePixelRatio * this.maxDegree, s = a * window.devicePixelRatio * this.maxDegree;
                try {
                    var l = n.getImageData(0, 0, t.width, t.height), c = this.win.document.createElement("canvas");
                    c.height = s;
                    c.width = o;
                    var u = c.getContext("2d");
                    return c.style.height = a + "px", c.style.width = r + "px", u.putImageData(l, 0, 0, 0, 0, o, s), c;
                } catch (t) {
                    throw this.printLoading(!1), xs.data.printConfig.definition > 1 ? (this.custTip("清晰度设置太高，请调低一点~"), Error("清晰度设置太高，请调低一点~")) : (this.custTip("数据量太大，请其他换打印或导出~"), Error("数据量太大，请其他换打印或导出~"));
                }
            }
        },
        {
            key: "rePainting",
            value: function(t) {
                var e = t.getContext("2d"), n = this.data.getRealPrintSize(), i = n.width, r = n.height, a = i * window.devicePixelRatio * this.maxDegree, o = r * window.devicePixelRatio * this.maxDegree, s = e.getImageData(0, 0, t.width, t.height), l = this.win.document.createElement("canvas");
                l.height = o;
                l.width = a;
                var c = l.getContext("2d");
                return l.style.height = r + "px", l.style.width = i + "px", c.putImageData(s, 0, 0, 0, 0, a, o), l;
            }
        },
        {
            key: "getPageData",
            value: function(t, e) {
                for(var n = "", i = {}, r = [], a = 0; a < e.length; a++){
                    var o = t[e[a]];
                    if ("1" == o.isPage) {
                        n = e[a];
                        i = o;
                        break;
                    }
                }
                return i && (r = i.list), {
                    pageKey: n,
                    resultList: r
                };
            }
        },
        {
            key: "getHeaderHeight",
            value: function(t, e) {
                var n = 0, i = this.data;
                for(var r in t)if ("len" != r) {
                    var a = Number(r);
                    if (a >= 0 && a < e) n += t[r].height || i.settings.row.height;
                }
                for(var o = 0; o < e; o++)t[o] || (n += i.settings.row.height);
                return n;
            }
        },
        {
            key: "delTableHeadData",
            value: function(t, e) {
                var n = t.rows, i = {};
                for(var r in n)"len" === r || Number(r) < e || (i[Number(r) - e] = n[r]);
                return i;
            }
        },
        {
            key: "isVericalReport",
            value: function() {
                var t = !1, e = this.data;
                return e.printElWidth && e.printElHeight && Number(e.printElWidth) > 1.4 * Number(e.printElHeight) && (t = !0), t;
            }
        },
        {
            key: "createPrintPage",
            value: function(t, e, n, i) {
                var r, a = this, o = this.data, s = this.doc, l = JSON.parse(X()(o.settings));
                J()(r = $()(o.settings)).call(r, function(t) {
                    var e = o.settings[t];
                    "function" == typeof e && (l[t] = e);
                });
                l.view.height = function() {
                    return e;
                };
                var c = window.document.createElement("div");
                c.setAttribute("id", t);
                window.document.body.appendChild(c);
                var u = x.spreadsheet(c, l);
                if (n.printConfig) n.printConfig.definition = this.maxDegree;
                else {
                    var A = this.maxDegree;
                    n.printConfig = {
                        paper: "A4",
                        width: 210,
                        height: 297,
                        definition: A,
                        isBackend: !1,
                        marginX: 10,
                        marginY: 10
                    };
                }
                u.loadData(n, !0);
                u.setExpData(o.getExpressionData());
                var h = this.createPringDiv();
                h.setAttribute("id", this.printPage);
                s.body.appendChild(h);
                var d = {
                    win: this.win,
                    doc: this.doc,
                    layerList: this.layerList,
                    printPage: -1 == i.currentPage ? -1 : this.printPage,
                    pageModel: i
                };
                return new (Q())(function(t) {
                    K()(function() {
                        u.getPrintCanvas(d).then(function(e) {
                            e && (e = a.rePainting(e, !1), window.document.body.removeChild(c), h.appendChild(e));
                            t();
                        });
                    }, 500);
                });
            }
        },
        {
            key: "renderLayers",
            value: function(t, e) {
                var n = this, i = this.data, r = this.type, a = this.canvas;
                return new (Q())(function(o) {
                    var s = [];
                    if (t && t.length > 0) {
                        var l, c = a.getContext("2d"), u = window.devicePixelRatio || 1, A = i.scroll, h = n.getAreaPosition(), d = ge(t);
                        try {
                            for(d.s(); !(l = d.n()).done;){
                                var f = l.value;
                                if ("area" === r) {
                                    if (!1 === n.layerInArea(f, h)) continue;
                                }
                                s.push(f.drawImage(c, u, A, e, i.settings.downLoadImage, {
                                    newLeft: -1,
                                    newTop: -1
                                }));
                            }
                        } catch (t) {
                            d.e(t);
                        } finally{
                            d.f();
                        }
                    }
                    0 == s.length ? o() : Q().all(s).then(function() {
                        o();
                    });
                });
            }
        },
        {
            key: "renderLayersForMultiPage",
            value: function(t, e) {
                var n = this, i = this.data, r = (this.type, this.canvas);
                return new (Q())(function(a) {
                    var o = [];
                    if (t && t.length > 0) {
                        var s, l = r.getContext("2d"), c = window.devicePixelRatio || 1, u = i.scroll, A = ge(t);
                        try {
                            for(A.s(); !(s = A.n()).done;){
                                var h = s.value;
                                if (console.log("layer.getPrintPage()", h.getPrintPage()), console.log("this.printPage()", n.printPage), h.getPrintPage() === n.printPage) {
                                    var d, f = h.getPrintRow(), p = i.getRCPosition(f, h.designCol), g = p.top, v = p.left;
                                    !0 === h.fixed && (g -= 25, v -= 60);
                                    d = {
                                        newTop: g,
                                        newLeft: v
                                    };
                                    console.log("layer.printRow" + h.printRow, d);
                                    o.push(h.drawImage(l, c, u, e, i.settings.downLoadImage, d));
                                    -1 == n.printPage && h.setRendered(!1);
                                }
                            }
                        } catch (t) {
                            A.e(t);
                        } finally{
                            A.f();
                        }
                    }
                    0 == o.length ? a() : Q().all(o).then(function(t) {
                        a();
                    });
                });
            }
        },
        {
            key: "getAreaPosition",
            value: function() {
                var t = this.data, e = t.getSelectRect(), n = e.eci, i = e.eri, r = e.sci, a = e.sri, o = (e.h, e.w, t.getRect({
                    sri: a,
                    sci: r,
                    eri: i,
                    eci: n
                })), s = o.t, l = o.l, c = o.height;
                return {
                    minX: l,
                    minY: s,
                    maxX: l + o.width,
                    maxY: s + c
                };
            }
        },
        {
            key: "layerInArea",
            value: function(t, e) {
                var n = t.getLayerRect(!0), i = n.width, r = n.height, a = n.row, o = n.col, s = this.data.getRect({
                    sri: a,
                    sci: o,
                    eri: a,
                    eci: o
                }), l = s.t, c = s.l, u = l + r, A = c + i;
                return this.pointInArea(c, l, e) && this.pointInArea(A, u, e);
            }
        },
        {
            key: "pointInArea",
            value: function(t, e, n) {
                var i = n.minX, r = n.minY, a = n.maxX, o = n.maxY;
                return e > r && e < o && t > i && t < a;
            }
        },
        {
            key: "clearCanvasBlank",
            value: function(t, e) {
                var n = this.data.settings, i = n.col.indexWidth || 0, r = t.getContext("2d"), a = 0;
                e && (a = Object(mt.e)(n.row.height));
                var o = r.getImageData(Object(mt.e)(i), a, t.width, t.height);
                return r.clearRect(0, 0, t.width, t.height), r.putImageData(o, 0, 0), o;
            }
        },
        {
            key: "genCanvas1",
            value: function(t, e, n) {
                var i = this;
                return new (Q())(function(t) {
                    t(i.canvas);
                });
            }
        },
        {
            key: "pdfManyPage",
            value: function(t, e, n, i) {
                var r = this;
                return new (Q())(function(a) {
                    K()(function() {
                        var o = r.pageModel;
                        o.currentPage;
                        o.pageMaxRowList;
                        o.pageSizeList;
                        o.isLastPage;
                        return r.preHandleLayer(!0, r.layerList, n), r.renderCanvas(!0).then(function(t) {
                            var e = document.getElementById(i);
                            return e.parentNode.removeChild(e), r.renderLayersForMultiPage(r.layerList, t);
                        }).then(function() {
                            a(r.genCanvas1(t, !0, e));
                        });
                    }, 500);
                });
            }
        },
        {
            key: "createPdfPage",
            value: function(e, n, i, r, a, o) {
                var s = window.document.createElement("div");
                s.setAttribute("id", e);
                document.body.appendChild(s);
                n.view.height = function() {
                    return r;
                };
                var l = x.spreadsheet(s, ye(ye({}, n), {}, {
                    source: "export_pdf"
                }));
                if (console.log("createPdfPage jsonData", i), i.printConfig) i.printConfig.definition = this.maxDegree;
                else {
                    var c = this.maxDegree;
                    i.printConfig = {
                        paper: "A4",
                        width: 210,
                        height: 297,
                        definition: c,
                        isBackend: !1,
                        marginX: 10,
                        marginY: 10
                    };
                }
                l.loadData(i);
                l.data.printElHeight = r;
                var u = {
                    win: this.win,
                    doc: this.doc,
                    layerList: this.layerList,
                    printPage: -1 == a.currentPage ? -1 : this.printPage,
                    pageModel: a
                }, A = new t(this.rpbar, l.data, "screen-pdf", !0).setExistWin(u);
                return o && o({
                    xsInstance: l
                }), A;
            }
        },
        {
            key: "createPdfPage2",
            value: function(t, e, n, i, r, a) {
                var o, s = window.document.createElement("div");
                s.setAttribute("id", t);
                document.body.appendChild(s);
                var l = 0;
                G()(o = et()(n.rows)).call(o, function(t) {
                    l += t.height ? t.height : xs.data.rows.height;
                });
                e.view.height = function() {
                    return l;
                };
                var c = x.spreadsheet(s, ye(ye({}, e), {}, {
                    source: "export_pdf"
                }));
                if (n.printConfig) n.printConfig.definition = this.maxDegree;
                else {
                    var u = this.maxDegree;
                    n.printConfig = {
                        paper: "A4",
                        width: 210,
                        height: 297,
                        definition: u,
                        isBackend: !1,
                        marginX: 10,
                        marginY: 10
                    };
                }
                if (c.loadData(n), c.data.printElHeight = l, a) for(var A = 0; A < Math.ceil(l / i); A++)a({
                    xsInstance: c
                });
                return new (Q())(function(t, e) {
                    var n = function() {
                        var e = c.data.getRealPdfSize(), n = [], r = e.width;
                        fe()(s.querySelector(".jm-sheet-overlayer"), {
                            width: r,
                            height: l,
                            useCORS: !0,
                            logging: !0,
                            backgroundColor: null
                        }).then(function(e) {
                            document.body.appendChild(e);
                            for(var a = 0; a < Math.ceil(l / i); a++){
                                var o = s.querySelector("canvas"), c = document.createElement("canvas"), u = c.getContext("2d");
                                c.width = r;
                                c.height = i;
                                u.drawImage(o, 0, a * i, r, i, 0, 0, r, i);
                                u.drawImage(e, 0, a * i, e.width, e.height, 0, 0, e.width, e.height);
                                n.push(c);
                            }
                            t(n);
                        }).catch(function(e) {
                            t([]);
                        });
                    };
                    K()(function() {
                        var t = s.querySelectorAll("img");
                        t.length ? function e() {
                            K()(function() {
                                var i;
                                it()(i = k()(t)).call(i, function(t) {
                                    return !t.complete;
                                }) ? e() : n();
                            }, 500);
                        }() : n();
                    }, 500);
                });
            }
        },
        {
            key: "printArea",
            value: function(t) {
                var e = this.data, n = document.createElement("canvas"), i = new vt.a(n, e);
                i.changePrintStatus(this.highDefinition);
                i.renderSelector();
                var r = this.win.document.createElement("div");
                return r.style.textAlign = "center", r.style.paddingTop = "20px", r.style.paddingRight = "60px", r.appendChild(n), this.doc.body.appendChild(r), this.win.print(), n;
            }
        },
        {
            key: "getMaxMinRowNum",
            value: function(t) {
                var e, n = 99, i = 0, r = ge(t);
                try {
                    for(r.s(); !(e = r.n()).done;){
                        var a = e.value, o = O()(a);
                        !o && 0 != o || o < 0 || (n > o && (n = o), i < o && (i = o));
                    }
                } catch (t) {
                    r.e(t);
                } finally{
                    r.f();
                }
                return {
                    minRowNum: n,
                    maxRowNum: i
                };
            }
        },
        {
            key: "isEmptyRow",
            value: function(t) {
                var e = !0;
                if ("{}" != X()(t) && t.cells && "{}" != X()(t.cells)) if (t.height) e = !1;
                else {
                    var n = $()(t.cells);
                    if (1 == n.length && "-1" == n[0]) e = !0;
                    else for(var i = 0; i < n.length; i++){
                        var r = t.cells[n[i]];
                        if ("" != r && "{}" != X()(r) && r.text) {
                            e = !1;
                            break;
                        }
                    }
                }
                else e = !0;
                return e;
            }
        },
        {
            key: "isChartRow",
            value: function(t) {
                for(var e = !1, n = $()(t.cells), i = 0; i < n.length; i++){
                    var r = t.cells[n[i]];
                    if (r && r.virtual) {
                        var a = r.virtual, o = this.getLayerByVirtualId(a);
                        if (o) {
                            e = {
                                height: o.containerHeight
                            };
                            break;
                        }
                    }
                    if (r && r.rendered) {
                        e = {
                            height: r.height
                        };
                        break;
                    }
                }
                return e;
            }
        },
        {
            key: "isAutoSizeRow",
            value: function(t, e) {
                for(var n = !1, i = $()(t.cells), r = 0; r < i.length; r++){
                    var a = t.cells[i[r]];
                    if (a && a.text && a.style) {
                        if (a.text.length > 100) {
                            if (!0 === e[a.style].textwrap) {
                                n = !0;
                                break;
                            }
                        }
                    }
                }
                return n;
            }
        },
        {
            key: "getLayerByVirtualId",
            value: function(t) {
                var e;
                return this.layerList && this.layerList.length > 0 ? at()(e = this.layerList).call(e, function(e) {
                    return e.getLayerId() == t;
                })[0] : "";
            }
        },
        {
            key: "getFinalJson",
            value: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], i = this.data, r = JSON.parse(X()(i.settings)), a = window.document.createElement("div");
                window.document.body.appendChild(a);
                r.expReplace = 1;
                r.printTable = e;
                r.clearEmpty = n;
                var o = $()(t.rows), s = function(t, e) {
                    var n = t[e];
                    O()(n) || 0 == n || e - 1 < 0 ? r.rowNumber = n : s(t, e - 1);
                };
                s(o, o.length - 1);
                var l = x.spreadsheet(a, ye(ye({}, r), {}, {
                    source: "other"
                }));
                l.loadData(t);
                l.setExpData(i.getExpressionData());
                a.parentNode.removeChild(a);
                var c = l.getData();
                return c.background = t.background || "", c.layerList = l.getLayerList(), c;
            }
        },
        {
            key: "getMaxRowNum",
            value: function(t, e, n, i, r) {
                if (1 === t) {
                    var a = Number(e[n]);
                    a > r && (r = a);
                } else i > r && (r = i);
                return r;
            }
        },
        {
            key: "checkBackground",
            value: function(t) {
                if (t.background && t.background.path) {
                    var e = t.rows;
                    e || (e = {});
                    e[0] || (e = {
                        0: {}
                    });
                    e[0].cells || (e[0].cells = {});
                    e[0].cells[0] || (e[0].cells[0] = {});
                    e[0].cells[0].text || (e[0].cells[0].text = " ");
                }
            }
        },
        {
            key: "getFixedRowsInfo",
            value: function(t) {
                var e = this.data, n = [], i = [], r = 0, a = [];
                if (t) for(var o = $()(t), s = 0; s < o.length; s++){
                    var l = t[o[s]];
                    if (l && l.cells) {
                        var c = !1, u = !1, A = $()(l.cells);
                        if (A && A.length > 0) for(var h = 0; h < A.length; h++){
                            var d = l.cells[A[h]];
                            if (1 == d.fixedHead) {
                                c = !0;
                                break;
                            }
                            if (1 == d.fixedTail) {
                                u = !0;
                                break;
                            }
                        }
                        var f = void 0;
                        if (this.isEmptyRow(l) && (f = e.settings.row.height), (f = l.height) || (f = e.settings.row.height), !0 === c) {
                            var p = Number(o[s]);
                            n.push({
                                row: l,
                                index: p
                            });
                            r += f;
                            a.push(p);
                        }
                        if (!0 === u) {
                            var g = Number(o[s]);
                            i.push({
                                row: l,
                                index: g
                            });
                            r += f;
                            a.push(g);
                        }
                    }
                }
                return {
                    fixedRowIndexArray: a,
                    totalHeight: r,
                    headRows: n,
                    tailRows: i
                };
            }
        },
        {
            key: "handleSecondPageRows",
            value: function(t, e) {
                var n;
                if (!t || 0 == t.length) return e;
                var i = {}, r = t.length;
                J()(n = $()(e)).call(n, function(t) {
                    i[Number(t) + r] = e[t];
                });
                for(var a = 0; a < r; a++)i[a] = t[a].row;
                return i;
            }
        },
        {
            key: "handleMultiPageData",
            value: function(t, e, n) {
                this.checkBackground(t);
                var i = this.data, r = i.getDataBeginLineHeight(), a = this.getFinalJson(t), o = a.styles, s = a.rows, l = a.merges, c = this.handleMyJsonMerge(l, s);
                this.handleLayerVirtualCell(s);
                for(var u = $()(s), A = this.getMaxMinRowNum(u), h = A.minRowNum, d = A.maxRowNum, f = [], p = h; p <= d; p++)f.push(p);
                var g = -1, v = i.settings.row.height, m = 0, y = [], w = [], b = (f[0], !1), B = [], C = 0, _ = this.getFixedRowsInfo(s), S = _.fixedRowIndexArray, k = _.totalHeight, I = _.headRows, L = _.tailRows, M = 0;
                for(i.printConfig.paginationShow && (M = 17), x.spreadsheet.isZoomPrint && (M = 0); g < f.length;){
                    var T = {}, D = 0, F = 0;
                    1 === ++m && (D += Number(r));
                    b = !0;
                    var E = {}, P = 0, N = !1;
                    if (0 == f.length && -1 == g) g = 0;
                    else {
                        P = D += k;
                        for(var U = 0; U < f.length; U++){
                            g++;
                            var Q = 0;
                            if (f.length === g) {
                                b = !0;
                                break;
                            }
                            if (st()(S).call(S, f[g]) >= 0) E[f[g]] = 1 === m ? f[g] : U;
                            else {
                                var R = s[f[g]];
                                if (R && !this.isEmptyRow(R)) {
                                    (Q = R.height) || (Q = i.settings.row.height);
                                    var H = this.isChartRow(R);
                                    if (H) {
                                        var j = O()(H.height || 0);
                                        if (j > Q) {
                                            if (D + Number(j) + M > e - 5) {
                                                console.log("打印当前页高度:", D + "," + D + ",pageHeight" + e + ",rowH" + v);
                                                g--;
                                                F = this.getMaxRowNum(m, f, g, --U, F);
                                                b = !1;
                                                break;
                                            }
                                        }
                                    }
                                    if ((D += Number(Q)) + M > e - 5) {
                                        console.log("打印当前页高度1:", D + "," + D + ",pageHeight" + e + ",rowH" + v);
                                        !1 === this.isAutoSizeRow(R, o) ? (g--, F = this.getMaxRowNum(m, f, g, --U, F)) : Q >= e && P == D - Q ? (T[U] = R, F = 1, N = !0) : (g--, F = this.getMaxRowNum(m, f, g, --U, F));
                                        b = !1;
                                        break;
                                    }
                                    F = this.getMaxRowNum(m, f, g, U, F);
                                    1 === m ? T[f[g]] = R : T[U] = R;
                                } else Q = i.settings.row.height, D += Number(Q);
                            }
                        }
                    }
                    if (0 != $()(T).length) {
                        if (this.handleLastRowMerge(T, l, C, c), C += F + 1, 1 == m) {
                            var z, V = ge(I);
                            try {
                                for(V.s(); !(z = V.n()).done;){
                                    var G = z.value;
                                    T[E[G.index]] = G.row;
                                }
                            } catch (t) {
                                V.e(t);
                            } finally{
                                V.f();
                            }
                        } else T = this.handleSecondPageRows(I, T);
                        var W, K = ge(L);
                        try {
                            for(K.s(); !(W = K.n()).done;){
                                var q = W.value, X = E[q.index];
                                if (!X) {
                                    var Y = $()(T);
                                    X = Number(Y[Y.length - 1]) + 1;
                                }
                                1 != m && b && I.length && (X = X + I.length - 1);
                                T[X] = q.row;
                            }
                        } catch (t) {
                            K.e(t);
                        } finally{
                            K.f();
                        }
                        a.rows = T;
                        w.push(F);
                        y.push($()(T).length);
                        this.printPage = m;
                        var J = new yt(m, w, y, b);
                        if (J.setHeight(e), n) this.pagingMergeRows(a), n(g, a, J, N);
                        else {
                            var Z = "report".concat(g), tt = this.createPrintPage(Z, e, a, J);
                            B.push(tt);
                        }
                    }
                }
                return B;
            }
        },
        {
            key: "pagingMergeRows",
            value: function(t) {
                var e, n = +$()(t.rows).pop(), i = t.fixedPrintTailRows && t.fixedPrintTailRows.length, r = t.rows || {};
                G()(e = ct()(r)).call(e, function(t) {
                    var e, r = _()(t, 2), a = r[0], o = r[1], s = +a, l = (void 0 === o ? {} : o).cells || {};
                    G()(e = ct()(l)).call(e, function(t) {
                        var e = _()(t, 2), r = (e[0], e[1]), a = void 0 === r ? {} : r;
                        if (a.merge) {
                            var o = a.merge[0];
                            if (o && s + o >= n) {
                                var l = s + o - n;
                                i && (l += i);
                                var c = a.merge[0] - l;
                                a.merge[0] = c < 0 ? 0 : c;
                            }
                        }
                    });
                });
            }
        },
        {
            key: "getbyMergeIndex",
            value: function(t) {
                var e = t.split(":"), n = Object(pe.b)(e[0]), i = _()(n, 2), r = i[0], a = i[1], o = a, s = r;
                if (e.length > 1) {
                    var l = Object(pe.b)(e[1]), c = _()(l, 2);
                    s = c[0];
                    o = c[1];
                }
                return {
                    sri: a,
                    sci: r,
                    eri: o,
                    eci: s
                };
            }
        },
        {
            key: "preHandleLayer",
            value: function(t, e, n) {
                var i = this.pageModel, r = i.currentPage, a = i.pageMaxRowList, o = i.isLastPage;
                console.log("当前页面数据------------------------------------", this.data.rows.getData());
                var s = 0, l = 0, c = this.data.getRealDataCellRange();
                if (1 == r) s = c.sri, l = a[0];
                else if (-1 == r) s = 0, l = 0;
                else {
                    for(var u = a[0], A = 0; A < r; A++)A == r - 1 && (s = u + 1), A > 0 && (u += a[A] + 1);
                    l = u;
                }
                var h = this.getPageVirtualRowNum(), d = this.pageModel.getHeight();
                if (this.layerList && this.layerList.length > 0) {
                    var f, p = ge(this.layerList);
                    try {
                        for(p.s(); !(f = p.n()).done;){
                            var g = f.value;
                            if (1 != g.getRendered()) {
                                var v = g.getViewPagePosition(!0);
                                if (console.log("adadadad", g), s <= v.row && l >= v.row) {
                                    g.setRendered(!0);
                                    var m = h[g.getLayerId()], y = !1;
                                    if (o) {
                                        var w = this.data.calcAllHeight(0, m);
                                        g.containerHeight && d - w < Number(g.containerHeight) && (y = !0);
                                    }
                                    1 == y ? (g.setPrintPage(-1), g.setPrintRow(0), !0 === t ? this.pdfLastLayerPage(d, g.getLayerId(), e, n) : this.printLastLayerPage(d, g.getLayerId())) : (g.setPrintPage(r), g.setPrintRow(m));
                                }
                            }
                        }
                    } catch (t) {
                        p.e(t);
                    } finally{
                        p.f();
                    }
                }
            }
        },
        {
            key: "printLastLayerPage",
            value: function(t, e) {
                var n = this.pageModel, i = (n.currentPage, n.pageMaxRowList), r = n.pageSizeList, a = n.isLastPage, o = new yt(-1, i, r, a), s = this.data.getData(), l = {
                    0: {
                        cells: {
                            0: {
                                text: " ",
                                virtual: e
                            }
                        }
                    }
                };
                s.rows = l;
                this.createPrintPage("report_layer_last", t, s, o);
            }
        },
        {
            key: "pdfLastLayerPage",
            value: function(t, e, n, i) {
                var r, a = this.data, o = this.pageModel, s = o.pageMaxRowList, l = o.pageSizeList, c = o.isLastPage, u = new yt(-1, s, l, c), A = a.getData(), h = {
                    0: {
                        cells: {
                            0: {
                                text: " ",
                                virtual: e
                            }
                        }
                    }
                };
                A.rows = h;
                var d = JSON.parse(X()(a.settings));
                J()(r = $()(a.settings)).call(r, function(t) {
                    var e = a.settings[t];
                    "function" == typeof e && (d[t] = e);
                });
                d.view.height = function() {
                    return t;
                };
                var f = this.createPdfPage("report_layer_last", d, A, t, u);
                K()(function() {
                    i.push(f.pdfManyPage(n, -1, i));
                }, 500);
            }
        },
        {
            key: "getPageVirtualRowNum",
            value: function() {
                var t, e = this.data.rows.getData(), n = {};
                return J()(t = $()(e)).call(t, function(t) {
                    if (e[t]) {
                        var i, r = e[t].cells;
                        if (r) J()(i = $()(r)).call(i, function(e) {
                            var i = r[e];
                            if (i) {
                                var a = i.virtual;
                                if (a) {
                                    var o = Number(t), s = n[a];
                                    (!s || s < o) && (n[a] = o);
                                }
                            }
                        });
                    }
                }), n;
            }
        },
        {
            key: "handleLayerVirtualCell",
            value: function(t) {
                if (this.layerList && this.layerList.length > 0) {
                    var e, n = this.getVirtualAbcMap(t), i = ge(this.layerList);
                    try {
                        for(i.s(); !(e = i.n()).done;){
                            var r = e.value, a = r.getLayerId();
                            r.setVirtualCellRange(n[a], !0);
                        }
                    } catch (t) {
                        i.e(t);
                    } finally{
                        i.f();
                    }
                }
            }
        },
        {
            key: "getVirtualAbcMap",
            value: function(t) {
                var e, n = {};
                return J()(e = $()(t)).call(e, function(e) {
                    if (t[e]) {
                        var i, r = t[e].cells;
                        if (r) if ("{}" == X()(r)) delete t[e];
                        else J()(i = $()(r)).call(i, function(t) {
                            var i = r[t];
                            if (i) {
                                var a = i.virtual;
                                a && (n[a] || (n[a] = []), n[a].push([
                                    Number(e),
                                    Number(t)
                                ]));
                            }
                        });
                    }
                }), n;
            }
        },
        {
            key: "printMultiPage",
            value: function() {
                var t = this, e = this.data, n = (e.settings.count, e.settings.parseDataFn);
                e.settings.getAllFn(this.queryParam).then(function(i) {
                    var r = ye({}, i.data.result), a = r.dataList, o = r.jsonStr, s = e.getRealPrintSize().height, l = $()(a), c = [];
                    if (1 == l.length) {
                        var u = a[$()(a)[0]].list, A = n(o, L()({}, $()(a)[0], u));
                        console.log("myjson", JSON.parse(X()(A)));
                        c = t.handleMultiPageData(A, s, null);
                    } else {
                        var h = n(o, a, !0);
                        c = t.handleMultiPageData(h, s, null);
                    }
                    t.addPrintPageStyle();
                    K()(function() {
                        Q().all(c).then(function() {
                            t.win.print();
                            t.printLoading(!1);
                        }).catch(function(t) {
                            console.error("错误", t);
                        });
                    }, 1e3);
                });
            }
        },
        {
            key: "doPrint",
            value: function(t) {
                var e = this, n = this.win, i = this.doc, r = this.createPringDiv();
                r.appendChild(t);
                i.body.appendChild(r);
                K()(function() {
                    console.log("打印完成");
                    e.printLoading(!1);
                    n.print();
                }, 1e3);
            }
        },
        {
            key: "pdfBackend",
            value: function(t) {
                var e = this, n = this.doc, i = n.createElement("style");
                i.innerHTML = "\n                @media print{\n                    @page{\n                    margin: 0cm;\n                    }\n                }\n             ";
                n.head.appendChild(i);
                this.type = "backend";
                this.renderCanvas(!0).then(function(n) {
                    var i = be.call(e);
                    e.canvasToPdf(i, t);
                }).catch(function() {
                    console.error("pdfBackend获取需要打印的canvas出现问题");
                });
            }
        },
        {
            key: "pdfMultiPage",
            value: function(t, e) {
                var n = this, i = this.data;
                this.layerList = t;
                var r = i.dataSetHeight;
                r || (r = i.settings.row.height);
                this.data.settings.count;
                var a = i.settings.parseDataFn, o = i.getRealPdfSize().height;
                if (x.spreadsheet.isAllZoomPrint) {
                    var s = i.getDataRect().h;
                    s >= o && (o = 2 * s);
                }
                this.printLoading(!0);
                i.settings.getAllFn(this.queryParam).then(function(r) {
                    var s, l = ye({}, r.data.result), c = l.dataList, u = $()(c), A = JSON.parse(X()(n.data.settings));
                    J()(s = $()(i.settings)).call(s, function(t) {
                        var e = i.settings[t];
                        "function" == typeof e && (A[t] = e);
                    });
                    A.downLoadImage = n.data.settings.downLoadImage;
                    var h = {}, d = l.jsonStr;
                    if (u.length > 1) h = a(d, c, !0);
                    else if (0 == u.length) h = a(d, {});
                    else {
                        var f = c[u[0]].list;
                        h = a(d, L()({}, u[0], f));
                    }
                    h.rows = Object(Kt.f)(h.rows);
                    var p = [], g = [];
                    n.handleMultiPageData(h, o, function(e, i, r, a) {
                        var s, l = "report".concat(e);
                        a ? (s = n.createPdfPage2(l, A, i, o, r, function(t) {
                            var e = t.xsInstance;
                            g.push(e);
                        }), p.push(s)) : (s = n.createPdfPage(l, A, i, o, r, function(t) {
                            var e = t.xsInstance;
                            g.push(e);
                        }), p.push(s.pdfManyPage(t, e, p, l)));
                    });
                    0 == p.length ? (x.spreadsheet.isAllZoomPrint || x.spreadsheet.isZoomPrint ? (n.custTip("无数据，不可打印"), delete x.spreadsheet.isAllZoomPrint, delete x.spreadsheet.isZoomPrint) : n.custTip("无导出数据!"), n.printLoading(!1)) : K()(function() {
                        x.spreadsheet.isZoomPrint || x.spreadsheet.isAllZoomPrint ? n.printCanvasToImage(p, g) : n.pdfAllPromise(p, e, g);
                    }, 500);
                });
            }
        },
        {
            key: "pdfOnePage",
            value: function(t, e) {
                var n = this;
                this.renderCanvas(!0).then(function(e) {
                    return n.renderLayers(t, e);
                }).then(function() {
                    var t = n.rePainting(n.canvas, !0);
                    n.canvasToPdf(t, e);
                });
            }
        },
        {
            key: "handleLastRowMerge",
            value: function(t, e, n, i) {
                if (e && e.length > 0) for(var r = $()(t), a = O()(r[r.length - 1]), o = O()(r[0]), s = 0; s < e.length; s++){
                    var l = e[s], c = this.getMergeRowIndex(l), u = c.col, A = c.start, h = c.end;
                    if (A != h) {
                        if (a + n < h && a + n >= A) if (o + n >= A) {
                            if (!i[l]) continue;
                            var d = JSON.parse(X()(i[l]));
                            if (d.merge) {
                                var f = a - o;
                                d.merge = [
                                    f,
                                    d.merge[1]
                                ];
                                t[o].cells[u + ""] = d;
                            }
                        } else {
                            var p = t[A - n + ""].cells[u + ""];
                            p && p.merge && (p.display || (p.merge = n + o < A ? [
                                a - A,
                                p.merge[1]
                            ] : [
                                a,
                                p.merge[1]
                            ]));
                        }
                        else if (a + n >= h && n + o > A && n + o <= h) {
                            if (!i[l]) continue;
                            var g = JSON.parse(X()(i[l]));
                            if (g.merge) {
                                var v = void 0;
                                v = h - n - o;
                                g.merge = [
                                    v,
                                    g.merge[1]
                                ];
                                t[o].cells[u + ""] = g;
                            }
                        }
                    }
                }
            }
        },
        {
            key: "handleMyJsonMerge",
            value: function(t, e) {
                var n = [];
                if (t && t.length > 0) {
                    var i, r, a = {}, o = ge(t);
                    try {
                        for(o.s(); !(r = o.n()).done;){
                            var s = r.value, l = this.getRowAndColIndex(s);
                            l.length > 0 && (a[s] = l);
                        }
                    } catch (t) {
                        o.e(t);
                    } finally{
                        o.f();
                    }
                    J()(i = $()(e)).call(i, function(t) {
                        var i;
                        J()(i = $()(a)).call(i, function(i) {
                            if (a[i][0] + "" == t) {
                                var r = e[t].cells[a[i][1]];
                                n[i] = r;
                            }
                        });
                    });
                }
                return n;
            }
        },
        {
            key: "getRowAndColIndex",
            value: function(t) {
                var e = t.split(":")[0], n = new RegExp("([A-Z]{1})([0-9]+)"), i = e.match(n);
                return i ? [
                    i[2] - 1,
                    i[1].charCodeAt(0) - 65
                ] : [];
            }
        },
        {
            key: "getMergeRowIndex",
            value: function(t) {
                var e = new RegExp("([A-Z]{1})([0-9]+):[A-Z]{1}([0-9]+)"), n = t.match(e);
                return n ? {
                    col: n[1].charCodeAt(0) - 65,
                    start: n[2] - 1,
                    end: n[3] - 1
                } : "";
            }
        },
        {
            key: "printTable",
            value: function(t) {
                var e = this, n = this.data;
                this.layerList = t;
                this.printLoading(!0);
                var i = n.settings.parseDataFn, r = n.getRealPrintSize(), a = r.width, o = r.height, s = r.noPadding, l = this.queryParam;
                x.spreadsheet.print_current && (l.isCurrentPage = !0, l.pageNo = n.settings.page, delete x.spreadsheet.print_current);
                (1 === xs.data.isSubmitForm ? Q().resolve() : n.settings.getAllFn(l)).then(function(r) {
                    var l, c;
                    if (1 === xs.data.isSubmitForm) (c = ye({
                        allRange: xs.data.allRange
                    }, xs.data.getData())).rows = Object(Kt.f)(c.rows);
                    else {
                        var u = ye({}, r.data.result), A = u.dataList, h = u.jsonStr, d = "";
                        if (1 == $()(A).length) {
                            var f = A[$()(A)[0]].list;
                            d = i(h, L()({}, $()(A)[0], f));
                        } else d = i(h, A, !0);
                        c = e.getFinalJson(d, 1, s);
                    }
                    var p = n.settings, g = p.domain, v = p.viewLocalImage;
                    null != t && t.length && null !== (l = c.layerList) && void 0 !== l && l.length && G()(t).call(t, function(t) {
                        if ("chart" == t.type) {
                            var e, n = At()(e = c.layerList).call(e, function(e) {
                                return e.id === t.id;
                            });
                            -1 != n && (t.extraFlag = "review", c.layerList[n] = t);
                        }
                    });
                    var m = new Ae(c, n, s);
                    m.setDomainInfo(g, v);
                    m.setPaperInfo(a, o);
                    !0 === n.printConfig.isBackend && m.isTemplatePrint();
                    m.getTable().then(function(t) {
                        var i = e.createPringDiv();
                        !0 === n.printConfig.isBackend && (i.style.height = "auto");
                        e.doc.body.appendChild(i);
                        var r, a = n.printPaperHeight, o = n.printConfig, s = t.length, l = 0, c = ge(t);
                        try {
                            for(c.s(); !(r = c.n()).done;){
                                var u = r.value;
                                if (u) {
                                    var A, h, d, f, p, g, v, y, w, b, x = Object(ft.b)("div").addClass("jm-print-pageWrap");
                                    if (o.headerFooterShow) x.attr("style", z()(A = "margin-left:".concat(o.isBackend ? 0 : Object(Kt.k)(null !== (h = o.marginX) && void 0 !== h ? h : 0), "px;margin-right:")).call(A, o.isBackend ? 0 : Object(Kt.k)(null !== (d = o.marginX) && void 0 !== d ? d : 0), "px;"));
                                    else x.attr("style", z()(f = z()(p = z()(g = "margin-left:".concat(o.isBackend ? 0 : Object(Kt.k)(null !== (v = o.marginX) && void 0 !== v ? v : 0), "px;margin-right:")).call(g, o.isBackend ? 0 : Object(Kt.k)(null !== (y = o.marginX) && void 0 !== y ? y : 0), "px;margin-top:")).call(p, o.isBackend ? 0 : Object(Kt.k)(null !== (w = o.marginY) && void 0 !== w ? w : 0), "px;padding-bottom:")).call(f, o.isBackend ? 0 : Object(Kt.k)(null !== (b = o.marginY) && void 0 !== b ? b : 0), "px;"));
                                    var B = Object(ft.b)("div").addClass("jm-print-pageContent").attr("style", "min-height:".concat(a, "px;position:relative;")), C = u.el.style.margin;
                                    if (C && B.css("margin", "".concat(C)), B.child(u), o.paginationShow) {
                                        var _, S = Object(ft.b)("p").addClass("jm-print-pagination").attr("style", "text-align:".concat("middle" == o.paginationLocation ? "center" : o.paginationLocation, ";"));
                                        S.html(z()(_ = "".concat(++l, "/")).call(_, s));
                                        B.child(S);
                                    }
                                    if (o.headerFooterShow) {
                                        var I, L = o.headerLocation, M = void 0 === L ? "middle" : L, T = o.headerText, D = void 0 === T ? "" : T, F = o.footerLocation, E = void 0 === F ? "right" : F, O = o.footerText, P = void 0 === O ? "" : O, N = Object(Kt.k)(null !== (I = o.marginY) && void 0 !== I ? I : 0), U = Object(ft.b)("div").addClass("jm-print-header").attr("style", "height:".concat(N, "px;")), Q = Object(ft.b)("div").addClass("jm-print-hf-text").attr("style", "text-align:".concat("middle" === M ? "center" : M, ";bottom: 2px;")).html("".concat(D));
                                        U.child(Q);
                                        var R = Object(ft.b)("div").addClass("jm-print-footer").attr("style", "height:".concat(N, "px;")), H = Object(ft.b)("div").addClass("jm-print-hf-text").attr("style", "text-align:".concat("middle" === E ? "center" : E, "; top:2px;")).html("".concat(P));
                                        R.child(H);
                                        x.child(U);
                                        x.child(B);
                                        x.child(R);
                                    }
                                    !o.headerFooterShow && x.child(B);
                                    i.appendChild(x.el);
                                    m.addTableContainerBackground(B.el);
                                }
                            }
                        } catch (t) {
                            c.e(t);
                        } finally{
                            c.f();
                        }
                        m.createLayerImage().then(function(t) {
                            var n, r = e.data, a = r.getPrintPaperInfo(), o = (a.w, a.h), s = (a.fullWidth, a.fullHeight, a.my), l = a.mx, c = r.printConfig, u = ge(t);
                            try {
                                for(u.s(); !(n = u.n()).done;){
                                    var A = n.value;
                                    if (A) {
                                        var h = A.style.top;
                                        if (!c.isBackend && h && ((h = dt()(h)) || 0 === h)) {
                                            var d = Math.ceil(h / o);
                                            0 === (h = d > 1 ? (d - 1) * (2 * Object(Kt.k)(s)) + Object(Kt.k)(s) + h : d * Object(Kt.k)(s) + h) && (h = Object(Kt.k)(s));
                                            A.style.top = "".concat(h, "px");
                                        }
                                        var f = A.style.left;
                                        !c.isBackend && f && ((f = dt()(f)) || 0 === f) && (A.style.left = "".concat(f + Object(Kt.k)(l), "px"));
                                        i.insertBefore(A, i.firstChild);
                                    }
                                }
                            } catch (t) {
                                u.e(t);
                            } finally{
                                u.f();
                            }
                        }).finally(function() {
                            var t = m.getHtmlHeadStyle();
                            e.addPrintTableStyle(t);
                            e.addPrintPageStyle();
                            Jt.e.length && G()(Jt.e).call(Jt.e, function(t) {
                                t();
                            });
                            e.insertFirefoxJs(e.doc.body);
                            K()(function() {
                                var t = e.win.document.querySelectorAll("img"), n = e;
                                t.length ? function e() {
                                    K()(function() {
                                        var i;
                                        it()(i = k()(t)).call(i, function(t) {
                                            return !t.complete;
                                        }) ? e() : (n.win.print(), n.printLoading(!1));
                                    }, 500);
                                }() : (e.win.print(), e.printLoading(!1));
                            }, 1e3);
                        });
                    });
                });
            }
        },
        {
            key: "insertFirefoxJs",
            value: function(t) {
                var e = document.createElement("script");
                e.innerHTML = "const getAttrValue = (elem, attr) => {\n\t\t\t\tlet value = getComputedStyle(elem, null)[attr];\n\t\t\t\tif (typeof value === 'string') {\n\t\t\t\t\t// 去掉单元\n\t\t\t\t\tvalue = value.replace(/px/, '');\n\t\t\t\t\tvalue = Number(value);\n\t\t\t\t}\n\t\t\t\treturn value;\n\t\t\t};\n\t\t\tfunction getMapTd(table) {\n\t\t\t\tconst rows = table.rows;\n\t\t\t\tconst numRows = rows.length;\n\t\t\t\tconst cellMap = Array.from({ length: numRows }, () => []);\n\t\t\t\tfor (let rowIndex = 0; rowIndex < numRows; rowIndex++) {\n\t\t\t\t\tconst row = rows[rowIndex];\n\t\t\t\t\tlet colIndex = 0;\n\t\t\t\t\tfor (let cellIndex = 0; cellIndex < row.cells.length; cellIndex++) {\n\t\t\t\t\t\t// Skip filled positions\n\t\t\t\t\t\twhile (cellMap[rowIndex][colIndex]) {\n\t\t\t\t\t\t\tcolIndex++;\n\t\t\t\t\t\t}\n\t\t\t\t\t\tconst cell = row.cells[cellIndex];\n\t\t\t\t\t\tconst colspan = cell.colSpan;\n\t\t\t\t\t\tconst rowspan = cell.rowSpan;\n\t\t\t\t\t\t// Mark the position of this cell in the map\n\t\t\t\t\t\tfor (let r = rowIndex; r < rowIndex + rowspan; r++) {\n\t\t\t\t\t\t\tfor (let c = colIndex; c < colIndex + colspan; c++) {\n\t\t\t\t\t\t\t\tcellMap[r][c] = cell;\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t\tcolIndex += colspan;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\treturn cellMap;\n\t\t\t}\n\t\t\tif (navigator.userAgent.indexOf('Firefox') != -1) {\n\t\t\t\tconst table = document.querySelectorAll('table');\n\t\t\t\tfor (let taIndex = 0, taLen = table.length; taIndex < taLen; taIndex++) {\n\t\t\t\t\tconst curTable = table[taIndex];\n\t\t\t\t\tconst mapTr = getMapTd(curTable);\n\t\t\t\t\tcurTable.style.borderCollapse = 'separate';\n\t\t\t\t\tconst tr = mapTr;\n\t\t\t\t\tfor (let trIndex = 0, trLen = tr.length; trIndex < trLen; trIndex++) {\n\t\t\t\t\t\tconst curTr = tr[trIndex];\n\t\t\t\t\t\tconst td = curTr;\n\t\t\t\t\t\tfor (let tdIndex = 0, tdLen = td.length; tdIndex < tdLen; tdIndex++) {\n\t\t\t\t\t\t\tconst curTd = td[tdIndex];\n\t\t\t\t\t\t\tif (getAttrValue(curTd, 'border-right-width')) {\n\t\t\t\t\t\t\t\t// 当前td有right边框 （去掉同行下一个td的左边框）\n\t\t\t\t\t\t\t\tconst nextTd = td[tdIndex + 1];\n\t\t\t\t\t\t\t\tif (nextTd && curTd != nextTd) {\n\t\t\t\t\t\t\t\t\tnextTd.style.borderLeftWidth = 0;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tif (getAttrValue(curTd, 'border-bottom-width')) {\n\t\t\t\t\t\t\t\t// 当前td有bottom边框 （去掉下一行tr同索引td的上边框）\n\t\t\t\t\t\t\t\tconst nextTr = tr[trIndex + 1];\n\t\t\t\t\t\t\t\tif (nextTr && nextTr[tdIndex] && nextTr[tdIndex] != curTd) {\n\t\t\t\t\t\t\t\t\tnextTr[tdIndex].style.borderTopWidth = 0;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n            }";
                var n, i = !!(n = navigator.userAgent.match(/Firefox\/([0-9]+)\./i)) && O()(n[1]);
                i && i > 116 && t.appendChild(e);
            }
        },
        {
            key: "addPrintTempImage",
            value: function() {
                var t = document.getElementById(Kt.v);
                t || ((t = document.createElement("img")).style.display = "none", t.id = Kt.v, document.body.appendChild(t));
            }
        },
        {
            key: "exportImage",
            value: function(t) {
                var e = this, n = this.data, i = this.queryParam, r = n.settings.parseDataFn;
                this.layerList = t;
                n.settings.getAllFn(i).then(function(i) {
                    var a, o = ye({}, i.data.result), s = o.dataList, l = o.jsonStr;
                    if (1 == $()(s).length) {
                        var c = s[$()(s)[0]].list;
                        a = r(l, L()({}, $()(s)[0], c));
                    } else a = r(l, s, !0);
                    var u = JSON.parse(X()(n.settings)), A = window.document.createElement("div");
                    window.document.body.appendChild(A);
                    u.expReplace = 1;
                    u.printTable = 1;
                    u.clearEmpty = !1;
                    var h = $()(a.rows), d = function(t, e) {
                        var n = t[e];
                        O()(n) || 0 == n || e - 1 < 0 ? u.rowNumber = n : d(t, e - 1);
                    };
                    d(h, h.length - 1);
                    u.downLoadImage = n.settings.downLoadImage;
                    u.exportImage = "1";
                    var f = x.spreadsheet(A, ye(ye({}, u), {}, {
                        source: "export_img"
                    }));
                    f.loadData(a);
                    f.updateLayerList(t);
                    f.setExpData(n.getExpressionData());
                    e.printLoading(!0);
                    K()(function() {
                        f.getCanvas().then(function(t) {
                            A.parentNode.removeChild(A);
                            e.printLoading(!1);
                        });
                    }, 1e3);
                });
            }
        },
        {
            key: "custTip",
            value: function(t) {
                this.tip_obj = new he.a(t);
                this.tip_obj.show(2e3);
            }
        }
    ]);
}();
