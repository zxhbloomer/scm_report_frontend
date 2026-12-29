"use strict";
var i = require("./module-11.js"), r = ()=>i && i.__esModule ? i.default : i, a = require("./module-29.js"), o = ()=>a && a.__esModule ? a.default : a, s = require("./module-30.js"), l = ()=>s && s.__esModule ? s.default : s, c = require("./module-31.js"), u = ()=>c && c.__esModule ? c.default : c, A = require("./module-39.js"), h = ()=>A && A.__esModule ? A.default : A, d = require("./module-40.js"), f = ()=>d && d.__esModule ? d.default : d, p = require("./module-37.js"), g = ()=>p && p.__esModule ? p.default : p, v = require("./module-42.js"), m = ()=>v && v.__esModule ? v.default : v, y = require("./module-49.js"), w = ()=>y && y.__esModule ? y.default : y, b = require("./module-50.js"), x = ()=>b && b.__esModule ? b.default : b, B = require("./module-35.js"), C = ()=>B && B.__esModule ? B.default : B, _ = require("./module-19.js"), S = ()=>_ && _.__esModule ? _.default : _, k = require("./module-16.js"), I = ()=>k && k.__esModule ? k.default : k, L = require("./module-28.js"), M = ()=>L && L.__esModule ? L.default : L, T = require("./module-326.js"), D = ()=>T && T.__esModule ? T.default : T, F = require("./module-7.js"), E = ()=>F && F.__esModule ? F.default : F, O = require("./module-44.js"), P = ()=>O && O.__esModule ? O.default : O, N = require("./module-4.js"), U = ()=>N && N.__esModule ? N.default : N, Q = require("./module-21.js"), R = ()=>Q && Q.__esModule ? Q.default : Q, H = require("./module-24.js"), j = ()=>H && H.__esModule ? H.default : H, z = require("./module-41.js"), V = ()=>z && z.__esModule ? z.default : z, G = require("./module-9.js"), W = ()=>G && G.__esModule ? G.default : G, K = require("./module-25.js"), q = ()=>K && K.__esModule ? K.default : K, X = require("./module-77.js"), Y = ()=>X && X.__esModule ? X.default : X, J = require("./module-34.js"), Z = ()=>J && J.__esModule ? J.default : J, $ = require("./module-46.js"), tt = ()=>$ && $.__esModule ? $.default : $, et = require("./module-36.js"), nt = ()=>et && et.__esModule ? et.default : et, it = require("./module-52.js"), rt = ()=>it && it.__esModule ? it.default : it, at = require("./module-26.js"), ot = ()=>at && at.__esModule ? at.default : at, st = require("./module-304.js"), lt = ()=>st && st.__esModule ? st.default : st, ct = require("./module-101.js"), ut = ()=>ct && ct.__esModule ? ct.default : ct, At = require("../component/sheet-viewport.js"), ht = require("./module-58.js"), dt = (require("./module-45.js"), require("./module-156.js")), ft = ()=>dt && dt.__esModule ? dt.default : dt, pt = require("./module-319.js"), gt = require("./module-211.js"), vt = require("./module-154.js");
var mt = function(t, e, n) {
    (void 0 !== n && !Object(vt.a)(t[e], n) || void 0 === n && !(e in t)) && Object(gt.a)(t, e, n);
};
var yt = function(t) {
    return function(e, n, i) {
        for(var r = -1, a = Object(e), o = i(e), s = o.length; s--;){
            var l = o[t ? s : ++r];
            if (!1 === n(a[l], l, a)) break;
        }
        return e;
    };
}(), wt = require("./module-310.js"), bt = require("./module-315.js"), xt = require("./module-308.js"), Bt = require("./module-324.js"), Ct = require("./module-251.js"), _t = require("./module-133.js"), St = require("./module-155.js"), kt = require("./module-93.js");
var It = function(t) {
    return Object(kt.a)(t) && Object(St.a)(t);
}, Lt = require("./module-208.js"), Mt = require("./module-207.js"), Tt = require("./module-88.js"), Dt = require("./module-111.js"), Ft = require("./module-210.js"), Et = Function.prototype, Ot = Object.prototype, Pt = Et.toString, Nt = Ot.hasOwnProperty, Ut = Pt.call(Object);
var Qt = function(t) {
    if (!Object(kt.a)(t) || "[object Object]" != Object(Dt.a)(t)) return !1;
    var e = Object(Ft.a)(t);
    if (null === e) return !0;
    var n = Nt.call(e, "constructor") && e.constructor;
    return "function" == typeof n && n instanceof n && Pt.call(n) == Ut;
}, Rt = require("./module-322.js");
var Ht = function(t, e) {
    if (("constructor" !== e || "function" != typeof t[e]) && "__proto__" != e) return t[e];
}, jt = require("./module-119.js"), zt = require("./module-120.js");
var Vt = function(t) {
    return Object(jt.a)(t, Object(zt.a)(t));
};
var Gt = function(t, e, n, i, r, a, o) {
    var s = Ht(t, n), l = Ht(e, n), c = o.get(l);
    if (c) mt(t, n, c);
    else {
        var u = a ? a(s, l, n + "", t, e, o) : void 0, A = void 0 === u;
        if (A) {
            var h = Object(_t.a)(l), d = !h && Object(Lt.a)(l), f = !h && !d && Object(Rt.a)(l);
            u = l;
            h || d || f ? Object(_t.a)(s) ? u = s : It(s) ? u = Object(xt.a)(s) : d ? (A = !1, u = Object(wt.a)(l, !0)) : f ? (A = !1, u = Object(bt.a)(l, !0)) : u = [] : Qt(l) || Object(Ct.a)(l) ? (u = s, Object(Ct.a)(s) ? u = Vt(s) : Object(Tt.a)(s) && !Object(Mt.a)(s) || (u = Object(Bt.a)(l))) : A = !1;
        }
        A && (o.set(l, u), r(u, l, i, a, o), o.delete(l));
        mt(t, n, u);
    }
};
var Wt = function t(e, n, i, r, a) {
    e !== n && yt(n, function(o, s) {
        if (a || (a = new pt.a), Object(Tt.a)(o)) Gt(e, n, s, i, t, r, a);
        else {
            var l = r ? r(Ht(e, s), o, s + "", e, n, a) : void 0;
            void 0 === l && (l = o);
            mt(e, s, l);
        }
    }, zt.a);
};
var Kt = function(t) {
    return t;
};
var qt = function(t, e, n) {
    switch(n.length){
        case 0:
            return t.call(e);
        case 1:
            return t.call(e, n[0]);
        case 2:
            return t.call(e, n[0], n[1]);
        case 3:
            return t.call(e, n[0], n[1], n[2]);
    }
    return t.apply(e, n);
}, Xt = Math.max;
var Yt = function(t, e, n) {
    return e = Xt(void 0 === e ? t.length - 1 : e, 0), function() {
        for(var i = arguments, r = -1, a = Xt(i.length - e, 0), o = Array(a); ++r < a;)o[r] = i[e + r];
        r = -1;
        for(var s = Array(e + 1); ++r < e;)s[r] = i[r];
        return s[e] = n(o), qt(t, this, s);
    };
};
var Jt = function(t) {
    return function() {
        return t;
    };
}, Zt = require("./module-215.js"), $t = Zt.a ? function(t, e) {
    return Object(Zt.a)(t, "toString", {
        configurable: !0,
        enumerable: !1,
        value: Jt(e),
        writable: !0
    });
} : Kt, te = Date.now;
var ee = function(t) {
    var e = 0, n = 0;
    return function() {
        var i = te(), r = 16 - (i - n);
        if (n = i, r > 0) {
            if (++e >= 800) return arguments[0];
        } else e = 0;
        return t.apply(void 0, arguments);
    };
}, ne = ee($t);
var ie = function(t, e) {
    return ne(Yt(t, e, Kt), t + "");
}, re = require("./module-314.js");
var ae = function(t, e, n) {
    if (!Object(Tt.a)(n)) return !1;
    var i = typeof e;
    return !!("number" == i ? Object(St.a)(n) && Object(re.a)(e, n.length) : "string" == i && e in n) && Object(vt.a)(n[e], t);
};
var oe = function(t) {
    return ie(function(e, n) {
        var i = -1, r = n.length, a = r > 1 ? n[r - 1] : void 0, o = r > 2 ? n[2] : void 0;
        for(a = t.length > 3 && "function" == typeof a ? (r--, a) : void 0, o && ae(n[0], n[1], o) && (a = r < 3 ? void 0 : a, r = 1), e = Object(e); ++i < r;){
            var s = n[i];
            s && t(e, s, i, a);
        }
        return e;
    });
}(function(t, e, n) {
    Wt(t, e, n);
}), se = require("./module-12.js"), le = {
    name: "pagination",
    props: {
        btnList: {
            type: Array,
            default: function() {
                return [];
            }
        }
    },
    data: function() {
        return {
            page: 1,
            total: 10,
            currentPageSize: 10,
            maxPage: 0,
            inputPage: 1,
            pageList: []
        };
    },
    created: function() {
        var t = this, e = xs.data;
        this.page = e.settings.page || 1;
        this.total = e.settings.total || 1;
        this.pageSize = e.settings.pageSize || 10;
        this.pageList = e.settings.pageSizeList || [
            {
                value: 10,
                label: "10条/页"
            },
            {
                value: 20,
                label: "20条/页"
            },
            {
                value: 30,
                label: "30条/页"
            },
            {
                value: 40,
                label: "40条/页"
            },
            {
                value: 60,
                label: "60条/页"
            },
            {
                value: 400,
                label: "400条/页"
            }
        ];
        ht.a.on("pagination:updateTotalRecord", function(e) {
            t.getPaginationTotal(e);
        });
    },
    watch: {
        page: {
            immediate: !0,
            handler: function() {
                this.inputPage = this.page;
            }
        }
    },
    methods: {
        getPaginationTotal: function(t) {
            this.maxPage = Math.ceil(t / this.currentPageSize);
            this.total = t;
        },
        getCurrentPageSize: function(t) {
            this.currentPageSize = t;
        },
        handleInputChange: function(t) {
            var e = t.target.value;
            /^\d?$/.test(e) ? (this.page = +e, this.inputPage = this.page, xs.data.settings.page, this.page, this.handleEmit("input")) : this.inputPage = "";
        },
        handleSelectChange: function(t) {
            this.page = 1;
            this.currentPageSize = t;
            xs.data.settings.pageSize = t;
            this.maxPage = Math.ceil(this.total / this.currentPageSize);
            this.handleEmit("pageSize");
        },
        handlePrev: function() {
            this.page > 1 && (this.page--, this.handleEmit("last"));
        },
        handlNext: function() {
            this.page < this.maxPage && (this.page++, this.handleEmit("next"));
        },
        handleFirst: function() {
            this.page = 1;
            this.handleEmit("first");
        },
        handleEnd: function() {
            this.page = this.maxPage;
            this.handleEmit("end");
        },
        handleEmit: function(t) {
            getPageResult(this.page, this.currentPageSize, t);
        }
    }
}, ce = (require("./module-1309.js"), require("./module-20.js")), ue = Object(ce.a)(le, function() {
    var t = this, e = t.$createElement, n = t._self._c || e;
    return n("div", {
        staticClass: "pagination"
    }, [
        t.btnList.includes("first") ? n("i-button", {
            attrs: {
                size: "small",
                disabled: t.page <= 1
            },
            on: {
                click: t.handleFirst
            }
        }, [
            t._v("首页")
        ]) : t._e(),
        t._v(" "),
        t.btnList.includes("prev") ? n("i-button", {
            attrs: {
                size: "small",
                disabled: t.page <= 1
            },
            on: {
                click: t.handlePrev
            }
        }, [
            t._v("上一页")
        ]) : t._e(),
        t._v(" "),
        t.btnList.includes("total") ? n("i-input", {
            attrs: {
                size: "small",
                disabled: t.maxPage == t.page && 1 == t.maxPage,
                value: t.inputPage
            },
            on: {
                "on-change": t.handleInputChange
            }
        }) : t._e(),
        t._v(" "),
        t.btnList.includes("total") ? n("span", {
            staticClass: "text"
        }, [
            t._v("/" + t._s(t.maxPage) + "（共" + t._s(t.total) + "条）")
        ]) : t._e(),
        t._v(" "),
        t.btnList.includes("paging") ? n("Select", {
            attrs: {
                size: "small",
                value: t.currentPageSize
            },
            on: {
                "on-change": t.handleSelectChange
            }
        }, t._l(t.pageList, function(e) {
            return n("Option", {
                key: e.value,
                attrs: {
                    value: e.value
                }
            }, [
                t._v(t._s(e.label))
            ]);
        }), 1) : t._e(),
        t._v(" "),
        t.btnList.includes("next") ? n("i-button", {
            attrs: {
                size: "small",
                disabled: t.page >= t.maxPage
            },
            on: {
                click: t.handlNext
            }
        }, [
            t._v("下一页")
        ]) : t._e(),
        t._v(" "),
        t.btnList.includes("last") ? n("i-button", {
            attrs: {
                size: "small",
                disabled: t.maxPage == t.page
            },
            on: {
                click: t.handleEnd
            }
        }, [
            t._v("尾页")
        ]) : t._e()
    ], 1);
}, [], !1, null, "39512faf", null).exports;
function Ae(t, e) {
    var n = void 0 !== w() && x()(t) || t["@@iterator"];
    if (!n) {
        if (j()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return he(t, e);
                var i = g()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? m()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? he(t, e) : void 0;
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
function he(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}
function de(t, e) {
    var n = r()(t);
    if (o()) {
        var i = o()(t);
        e && (i = q()(i).call(i, function(e) {
            return l()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function fe(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? E()(n = de(Object(r), !0)).call(n, function(e) {
            C()(t, e, r[e]);
        }) : u() ? h()(t, u()(r)) : E()(i = de(Object(r))).call(i, function(e) {
            f()(t, e, l()(r, e));
        });
    }
    return t;
}
var pe = {}, ge = !1, ve = {}, me = {
    name: "ViewApp",
    components: {
        pagination: ue
    },
    data: function() {
        return {
            value: "",
            pageConfig: {
                main: [],
                sub: {}
            },
            saveloading: !1,
            formModel: {
                main: {},
                sub: {}
            },
            formRules: {
                main: {},
                sub: {}
            },
            mode: xs.data.settings.readOnly ? "view" : "design",
            getPageMode: "add",
            isShare: !1,
            dataId: null,
            hitCell: null,
            hitSubTable: null,
            hitRecord: null,
            hitLastRecord: null,
            record: [],
            modal: {
                show: !1,
                detailId: ""
            },
            isUseQueryForm: !1,
            btn: {
                show: !0,
                btnList: [
                    "save",
                    "subTable_add",
                    "verify",
                    "subTable_del",
                    "print",
                    "close",
                    "first",
                    "prev",
                    "next",
                    "paging",
                    "total",
                    "last"
                ]
            }
        };
    },
    watch: {
        pageConfig: {
            immediate: !0,
            handler: function(t, e) {
                this.controlDesignToolbar();
            }
        },
        mode: {
            immediate: !0,
            handler: function(t, e) {
                if ("view" === this.mode) {
                    var n;
                    if (M()(n = location.pathname).call(n, "jmreport/shareView") && (this.isShare = !0), "detail" == viewPageType || "edit" == viewPageType) return void (this.getPageMode = viewPageType);
                    this.getPageMode = "add";
                } else this.getPageMode = "design";
            }
        }
    },
    created: function() {
        var t = this;
        (window.viewApp = this, ht.a.on("setPageConfig", function(e) {
            console.log("setPageConfig:", e);
            var n = xs.data.queryFormSetting, i = null == n ? void 0 : n.useQueryForm;
            t.isUseQueryForm = !!i;
            t.pageConfig = t.analysis(e);
            t.btn = xs.data.fillFormToolbar;
        }), "edit" == this.getPageMode || "detail" == this.getPageMode) && (this.dataId = formDataId);
    },
    methods: {
        setClearable: function(t) {
            return !t.props.readonly;
        },
        getText: function() {
            if ("add" == this.getPageMode) {
                var t = xs.data.queryFormSetting;
                return (null == t ? void 0 : t.useQueryForm) ? "保存" : "提交";
            }
            return "保存";
        },
        getFlatPageConfig: function() {
            var t, e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "all", n = [];
            if ("all" == e) n = I()(this.pageConfig.main), E()(t = P()(this.pageConfig.sub)).call(t, function(t) {
                var e, i = S()(t, 2), r = (i[0], i[1]);
                (e = n).push.apply(e, I()(r));
            });
            else if ("main" == e) n = I()(this.pageConfig.main);
            else if ("sub" == e) {
                var i;
                E()(i = P()(this.pageConfig.sub)).call(i, function(t) {
                    var e, i = S()(t, 2), r = (i[0], i[1]);
                    (e = n).push.apply(e, I()(r));
                });
            }
            return n;
        },
        analysis: function(t) {
            var e, n = this, i = {
                main: {},
                sub: {}
            }, r = {
                main: {},
                sub: {}
            }, a = {
                main: [],
                sub: {}
            };
            return E()(t).call(t, function(t) {
                var e, o, s, l, c, u, A, h, d, f, p, g, v, m, y;
                t.props = {};
                var w, b = "main";
                t.isSubTableOrCollection ? (b = U()(w = "sub.".concat(t.subTableOrCollectionId, ".")).call(w, t.field), a.sub[t.subTableOrCollectionId] || (a.sub[t.subTableOrCollectionId] = []), a.sub[t.subTableOrCollectionId].push(t)) : (b = "main.".concat(t.field), a.main.push(t));
                if (t.props.placeholder = t.placeholder, t.props.disabled = !!t.disabled, t.props.readonly = !!t.readonly, "view" === n.mode) {
                    !function() {
                        var e;
                        if (M()(e = [
                            "DatePicker-date",
                            "DatePicker-time",
                            "TimePicker",
                            "ColorPicker",
                            "input-text",
                            "input-textarea",
                            "JMoney",
                            "InputNumber"
                        ]).call(e, t.componentFlag)) {
                            var n, i = null !== (n = t.value) && void 0 !== n ? n : t.defaultValue, r = i;
                            null != i && R()(function() {
                                var e;
                                null === (e = xs.sheet.fillFormView) || void 0 === e || e.setCellText({
                                    item: t,
                                    value: i,
                                    originValue: r
                                });
                            }, 0);
                        }
                    }();
                }
                if (("edit" === n.getPageMode || "detail" === n.getPageMode || "design" == n.getPageMode && (se.y.test(t.defaultValue) || se.c.test(t.defaultValue))) && (t.defaultValue = null), n.setNestedProperty(i, b, null !== (e = null !== (o = t.value) && void 0 !== o ? o : t.defaultValue) && void 0 !== e ? e : null), "add" == n.getPageMode && null != t.cellText && (Object(se.o)(t.cellText, "String") && t.cellText.length || Object(se.o)(t.cellText, "Number"))) {
                    var x;
                    n.setNestedProperty(i, b, t.cellText);
                    var B = [
                        "JCheckbox",
                        "JUploadImage",
                        "JUploadFile",
                        "JRole",
                        "JUser",
                        "JDepartment",
                        "JSelectTree",
                        "JAreaLinkage",
                        "JSelectTree"
                    ];
                    if (M()(B).call(B, t.componentFlag) || M()(x = [
                        "JSelect"
                    ]).call(x, t.componentFlag) && t.multiple) if (!1 === t.multiple) {
                        var C = t.cellText.toString().split(",");
                        C.length > 1 && (C = [
                            C[0]
                        ]);
                        n.setNestedProperty(i, b, C);
                    } else n.setNestedProperty(i, b, t.cellText.toString().split(","));
                }
                if (null == n.getNestedProperty(r, b) && n.setNestedProperty(r, b, []), "view" == n.mode) {
                    if (t.required) {
                        var _ = function(e, n, i) {
                            if ("" === n || null == n || j()(n) && 0 == n.length) {
                                var r = t.labelText ? "请输入".concat(t.labelText) : "不能为空~";
                                i(new Error(r));
                            } else i();
                        }, k = n.getNestedProperty(r, b);
                        R()(function() {
                            k.push({
                                validator: _,
                                trigger: "change"
                            });
                        }, 0);
                    }
                    if (t.unique) {
                        var I = n, L = function(e, n, i) {
                            var r, a, o, s = t.field;
                            t.recordIndex && (s = t.originField);
                            var l = U()(r = U()(a = U()(o = "".concat(xs.data.settings.domain, "/jmreport/form/repeat/check/")).call(o, configId, "/")).call(a, s, "/")).call(r, n), c = xs.data.queryFormSetting;
                            if (null == c ? void 0 : c.useQueryForm) t.recordIndex ? l += "?dataId=".concat(t.recordIndex) : l += "?dataId=".concat(c.idValue);
                            else if ("edit" === I.getPageMode) if (t.recordIndex) l += "?dataId=".concat(t.recordIndex);
                            else {
                                var u = I.dataId;
                                l += "?dataId=".concat(u);
                            }
                            var A, h = !1;
                            t.recordIndex && E()(A = P()(I.formModel)).call(A, function(e) {
                                var i, r = S()(e, 2), a = r[0], o = r[1];
                                "sub" == a && E()(i = P()(o)).call(i, function(e) {
                                    var i, r = S()(e, 2), a = r[0], o = r[1];
                                    a === t.subTableOrCollectionId && E()(i = P()(o)).call(i, function(e) {
                                        var i = S()(e, 2), r = i[0], a = i[1];
                                        if (r != t.field) {
                                            var o = r.split("_");
                                            o.pop();
                                            o.join("_") === t.originField && a === n && (h = !0);
                                        }
                                    });
                                });
                            });
                            h ? i(new Error("该值已存在，不允许重复！")) : $http.get({
                                url: l,
                                contentType: "json",
                                success: function(t) {
                                    !0 === t ? i() : i(new Error("该值已存在，不允许重复！"));
                                },
                                fail: function(t) {
                                    i(new Error("网络超时，一会儿重试~"));
                                }
                            });
                        }, T = n.getNestedProperty(r, b);
                        R()(function() {
                            T.push({
                                validator: L,
                                trigger: "blur"
                            });
                        }, 0);
                    }
                    if (t.pattern) {
                        var D = function(e, n, i) {
                            new RegExp("".concat(t.pattern)).test(n) ? i() : i(new Error("".concat(t.patternErrorTip)));
                        }, F = n.getNestedProperty(r, b);
                        R()(function() {
                            F.push({
                                validator: D,
                                trigger: "change"
                            });
                        }, 0);
                    }
                }
                if ("input-textarea" == t.componentFlag ? V()(t.props, {
                    type: "textarea"
                }) : M()(s = [
                    "JRadio",
                    "JSelect",
                    "JCheckbox"
                ]).call(s, t.componentFlag) && (t.props.dataSource = t.dataSource, "static" == t.dataSource ? t.props.options = t.options : "api" == t.dataSource ? t.props.apiUrl = t.apiUrl : "dict" == t.dataSource ? t.props.dictCode = t.dictCode : "tableDict" == t.dataSource && (t.props.tDict_dataOrigin = t.tDict_dataOrigin, t.props.tDict_tableName = t.tDict_tableName, t.props.tDict_valueField = t.tDict_valueField, t.props.tDict_labelField = t.tDict_labelField)), M()(l = [
                    "JRadio",
                    "JCheckbox",
                    "JSwitch",
                    "JUploadImage"
                ]).call(l, t.componentFlag) && (t.props.h_align = t.h_align), M()(c = [
                    "JSelect"
                ]).call(c, t.componentFlag) && (t.props.multiple = !!t.multiple), M()(u = [
                    "ColorPicker"
                ]).call(u, t.componentFlag) && (t.props.alpha = t.alpha, null == n.getNestedProperty(i, b) && n.setNestedProperty(i, b, "")), M()(A = [
                    "DatePicker"
                ]).call(A, t.component) && (V()(t.props, {
                    type: t.dateShowType
                }), V()(t.props, {
                    format: t.dateFormat
                })), M()(h = [
                    "TimePicker"
                ]).call(h, t.component) && V()(t.props, {
                    type: t.timeType
                }), M()(d = [
                    "InputNumber"
                ]).call(d, t.component)) {
                    0 == t.isLimitMinNum && null != t.minNum && (t.props.min = t.minNum);
                    0 == t.isLimitMaxNum && null != t.maxNum && (t.props.max = t.maxNum);
                    null != t.precision && (t.props.precision = t.precision);
                    var O = n.getNestedProperty(i, b);
                    Object(se.o)(O, "String") && O.length && n.setNestedProperty(i, b, +O);
                    t.component = "JInputNumber";
                }
                if (M()(f = [
                    "JMoney"
                ]).call(f, t.component)) {
                    null != t.precision && (t.props.precision = t.precision);
                    t.props.addon = t.addon;
                    t.moenyUnit && (t.props.moenyUnit = t.moenyUnit);
                    var N = n.getNestedProperty(i, b);
                    Object(se.o)(N, "String") && N.length && n.setNestedProperty(i, b, +N);
                }
                if (M()(p = [
                    "JSwitch"
                ]).call(p, t.component) && (t.props.switchOpen = t.switchOpen, t.props.switchClose = t.switchClose), M()(g = [
                    "JAreaLinkage"
                ]).call(g, t.component) && (t.props.showRang = t.areaType), M()(v = [
                    "JUploadImage",
                    "JUploadFile"
                ]).call(v, t.component) && (t.props.maxUploadNum = t.maxUploadNum, t.props.multiple = !!t.multiple), M()(m = [
                    "JRole",
                    "JUser",
                    "JDepartment",
                    "JSelectTree"
                ]).call(m, t.component) && (t.props.multiple = !!t.multiple, t.props.apiUrl = t.apiUrl), M()(y = [
                    "JSelectTree",
                    "JDepartment",
                    "JRadio",
                    "JSelect",
                    "JCheckbox"
                ]).call(y, t.component)) {
                    if (j()(t.value)) {
                        var Q, H = W()(Q = t.value).call(Q, function(t) {
                            return t.toString();
                        });
                        n.setNestedProperty(i, b, H);
                    } else if ("number" == typeof t.value) {
                        var z, G = null === (z = t.value) || void 0 === z ? void 0 : z.toString();
                        n.setNestedProperty(i, b, G);
                    }
                }
            }), E()(e = P()(this.formModel.sub)).call(e, function(t) {
                var e, r = S()(t, 2), a = r[0], o = r[1];
                E()(e = P()(o)).call(e, function(t) {
                    var e = S()(t, 2), r = e[0];
                    e[1];
                    i.sub[a] && void 0 === i.sub[a][r] && delete n.formModel.sub[a][r];
                });
            }), "design" == this.mode ? this.formModel = i : this.formModel = oe({}, i, this.formModel), this.formRules = r, a;
        },
        subTableRenderStart: function() {
            return pe = {}, !0;
        },
        getSubTableBtnShow: function(t, e) {
            var n, i = U()(n = "".concat(t.toString(), "-")).call(n, e.recordIndex);
            if (pe[i]) return !1;
            var r, a = q()(r = this.pageConfig.sub[t]).call(r, function(t) {
                return t.recordIndex === e.recordIndex;
            }), o = W()(a).call(a, function(t) {
                return t.ci;
            });
            return Y()(o).call(o, function(t, e) {
                return t - e;
            }), e.ci === o[o.length - 1] && (pe[i] = 1, !0);
        },
        setNestedProperty: function(t, e, n) {
            for(var i = e.split("."), r = t, a = 0; a < i.length; a++){
                var o = i[a];
                a === i.length - 1 ? r[o] = n : (r[o] || (r[o] = {}), r = r[o]);
            }
        },
        getNestedProperty: function(t, e) {
            for(var n = e.split("."), i = t, r = 0; r < n.length; r++){
                var a = n[r];
                if (!i || !i.hasOwnProperty(a)) return;
                i = i[a];
            }
            return i;
        },
        getEventHandlers: function(t) {
            return t.events || {};
        },
        handleChange: function(t) {
            console.log("change", t);
        },
        handleMousewheel: function(t) {
            "view" === this.mode && At.scrollSheetByWheel(xs.sheet, t);
        },
        controlDesignToolbar: function() {
            if ("design" === this.mode) {
                var t, e = null === (t = xs.sheet) || void 0 === t || null === (t = t.toolbar) || void 0 === t || null === (t = t.fillFormLayoutEl) || void 0 === t || null === (t = t.el) || void 0 === t ? void 0 : t.el;
                e && (this.pageConfig.length ? e.classList.add("disabled") : e.classList.remove("disabled"));
            }
        },
        handleBtnAdd: function(t) {
            var e = t.ri, n = t.ci;
            this.handleHitTarget(e, n);
            this.handleAdd();
        },
        handleBtnDel: function(t) {
            var e = t.ri, n = t.ci;
            this.handleHitTarget(e, n);
            this.handleDel();
        },
        handleClickForm: function(t) {
            var e = xs.data.getCellRectByXY(t.clientX, t.clientY - 40 + 25), n = e.ri, i = e.ci;
            this.handleHitTarget(n, i);
        },
        handleHitTarget: function(t, e) {
            for(var n = xs, i = (n.sheet, n.data.recordSubTableOrCollection), r = i.range, a = i.record, o = 0, s = r.length; o < s; o++){
                var l = r[o];
                if (Object(se.r)(l, {
                    ri: t,
                    ci: e
                })) {
                    this.hitCell = [
                        t,
                        e
                    ];
                    this.hitSubTable = l;
                    this.hitRecord = this.getRecordByHitCell({
                        ri: t,
                        ci: e
                    });
                    var c = Z()(a).call(a, function(n) {
                        return Object(se.r)(n, {
                            ri: t,
                            ci: e
                        });
                    });
                    return void (c && c.sri === l.sri && c.eri === l.eri && c.sci === l.sci && c.eci === l.eci ? this.hitLastRecord = !0 : this.hitLastRecord = !1);
                }
            }
            this.restHitStatus();
        },
        restHitStatus: function() {
            this.hitSubTable = null;
            this.hitRecord = null;
            this.hitCell = null;
            this.hitLastRecord = null;
        },
        handleAdd: function() {
            var t = this;
            if (!ge) {
                ge = !0;
                var e = xs.data.recordSubTableOrCollection, n = e.record, i = (e.range, this.hitRecord);
                this.hitRecord;
                if (i) {
                    var r = i.sri, a = i.eri, o = i.sci, s = i.eci, l = xs, c = l.sheet, u = l.data, A = a - r + 1, h = +a + 1, d = h + A - 1;
                    c.selector.set(h, o);
                    u.insert("row", A);
                    this.changeRange({
                        rowIndex: h,
                        len: A,
                        data: u
                    });
                    n.push({
                        sri: h,
                        eri: d,
                        sci: o,
                        eci: s
                    });
                    c.selector.set(r, o);
                    c.selector.setEnd(a, s);
                    this.copy();
                    c.selector.set(h, o);
                    this.paste();
                    this.clearClipboard();
                    for(var f = Object(se.m)(), p = xs.data.rows._, g = 0, v = h; v <= d; v++){
                        var m = p[v];
                        m || (p[v] = {
                            cells: {}
                        }, m = p[v]);
                        var y, w = p[r + g], b = m.cells;
                        if (b) E()(y = P()(b)).call(y, function(e) {
                            var n, i = S()(e, 2), r = (i[0], i[1]), a = null == r ? void 0 : r.fillForm;
                            a && (a.recordIndex = "uuid".concat(f), a.field = U()(n = "".concat(a.originField, "_")).call(n, a.recordIndex), "edit" === t.getPageMode && (delete a.value, r.text = ""));
                        });
                        m.height = w.height;
                        g++;
                    }
                    c.renderTable();
                    c.fillFormView.setPageJson(u.rows.getData());
                }
                R()(function() {
                    ge = !1;
                }, 0);
            }
        },
        handleDel: function() {
            var t = this;
            if (this.hitLastRecord) this.$Message.warning({
                content: "子表\\集合最后一条能删除~"
            });
            else if (!ge) {
                ge = !0;
                var e = xs.data.recordSubTableOrCollection, n = e.record, i = e.range, r = this.hitRecord;
                if (r) {
                    var a, o = r.sri, s = r.eri, l = r.sci, c = r.eci, u = xs, A = u.sheet, h = u.data, d = s - o + 1, f = tt()(n).call(n, function(t) {
                        return "equal" === Object(se.w)(t, r);
                    });
                    -1 != f && nt()(n).call(n, f, 1);
                    var p = null === (a = A.data.getCell(this.hitCell[0], this.hitCell[1])) || void 0 === a ? void 0 : a.fillForm.recordIndex;
                    if (p && !1 === rt()(p).call(p, "uuid")) {
                        var g = tt()(i).call(i, function(e) {
                            return "equal" === Object(se.w)(e, t.hitSubTable);
                        });
                        if (-1 == g) console.log("删除时，记录找不到子表。");
                        else {
                            var v = g.toString();
                            ve[v] || (ve[v] = []);
                            ve[v].push(p);
                        }
                    }
                    this.changeRange({
                        rowIndex: s,
                        len: d,
                        data: h,
                        flag: "remove"
                    });
                    A.selector.set(o, l);
                    A.selector.setEnd(s, c);
                    h.delete("row");
                    A.renderTable();
                    A.fillFormView.setPageJson(h.rows.getData());
                    this.restHitStatus();
                    A.selector.set(0, 0);
                    A.selector.setEnd(0, 0);
                }
                R()(function() {
                    ge = !1;
                }, 100);
            }
        },
        changeRange: function(t) {
            for(var e = t.rowIndex, n = t.len, i = t.data, r = t.flag, a = void 0 === r ? "add" : r, o = i.recordSubTableOrCollection, s = o.record, l = o.range, c = function(t) {
                "add" === a ? (t.sri += n, t.eri += n) : (t.sri -= n, t.eri -= n);
            }, u = 0, A = l.length; u < A; u++){
                var h = l[u], d = h.sri;
                h.eri;
                h.sci;
                h.eci;
                "equal" === Object(se.w)(h, this.hitSubTable) ? "add" === a ? h.eri += n : (h.eri -= n, h.eri - d < 0 && (nt()(l).call(l, u, 1), u--, A--)) : d > e && c(h);
            }
            E()(s).call(s, function(t) {
                var i = t.sri;
                t.eri;
                t.sci;
                t.eci;
                "add" === a ? i >= e && (t.sri += n, t.eri += n) : i > e && (t.sri -= n, t.eri -= n);
            });
        },
        getRecordByHitCell: function(t) {
            for(var e = t.ri, n = t.ci, i = xs, r = (i.sheet, i.data.recordSubTableOrCollection.record), a = 0, o = r.length; a < o; a++){
                var s = r[a];
                if (Object(se.r)(s, {
                    ri: e,
                    ci: n
                })) return fe({}, s);
            }
            return null;
        },
        copy: function() {
            var t = xs.sheet, e = t.data, n = t.selector;
            e.copy();
            n.showClipboard();
        },
        paste: function() {
            xs.sheet.data.paste("all", function(t) {
                return vm.$Message({
                    content: t
                });
            });
        },
        clearClipboard: function() {
            var t = xs.sheet, e = t.data, n = t.selector;
            e.clearClipboard();
            n.hideClipboard();
        },
        handleVerify: function() {
            var t, e, n, i = this, r = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).cb, a = [], o = U()(t = []).call(t, I()(null !== (e = this.$refs.mainFormRef) && void 0 !== e ? e : []), I()(null !== (n = this.$refs.subFormRef) && void 0 !== n ? n : []));
            E()(o).call(o, function(t) {
                a.push(t.validate());
            });
            ot().all(a).then(function(t) {
                var e = lt()(t).call(t, function(t) {
                    return !!t;
                });
                e ? r ? r(e) : i.$Message.success({
                    content: "校验通过"
                }) : r ? r(e) : i.$Message.warning({
                    content: "校验不通过"
                });
            });
        },
        handleSave: function() {
            var t = this, e = this;
            this.handleVerify({
                cb: function(n) {
                    var i;
                    if (n) {
                        var r = {
                            singleData: {},
                            listData: [],
                            delIds: []
                        }, a = function(t) {
                            var n, i, r = t.obj, a = t.field, o = t.value, s = t.tableType, l = t.subKey, c = "field";
                            if ("main" == s) n = Z()(i = e.getFlatPageConfig("main")).call(i, function(t) {
                                return t.field === a;
                            });
                            else if ("sub" == s) {
                                var u;
                                c = "originField";
                                n = Z()(u = e.pageConfig.sub[l]).call(u, function(t) {
                                    return t.originField === a;
                                });
                            }
                            if (n) {
                                if (Object(se.o)(o, "Date") && n.dateFormat) {
                                    var A = n.dateFormat.toLocaleUpperCase();
                                    A = A.replace("HH:MM:SS", "HH:mm:ss");
                                    o = ft()(o).format(A);
                                }
                                if ("" == o || j()(o) && 0 == o.length) return;
                                r[n[c]] = o;
                            }
                        };
                        if (E()(i = P()(e.formModel)).call(i, function(e) {
                            var n, i = S()(e, 2), o = i[0], s = i[1];
                            if ("main" == o) E()(n = P()(s)).call(n, function(t) {
                                var e = S()(t, 2), n = e[0], i = e[1];
                                a({
                                    obj: r.singleData,
                                    field: n,
                                    value: i,
                                    tableType: "main"
                                });
                            });
                            else if ("sub" == o) {
                                var l;
                                E()(l = P()(s)).call(l, function(e) {
                                    var n, i = S()(e, 2), o = i[0], s = i[1];
                                    r.listData[+o] = [];
                                    var l = r.listData[+o], c = new (ut());
                                    E()(n = P()(s)).call(n, function(t) {
                                        var e = S()(t, 2), n = e[0], i = e[1], r = n.split("_"), a = r.pop();
                                        c.has(a) || c.set(a, {});
                                        r = r.join("_");
                                        var o = c.get(a);
                                        console.log("_obj", o);
                                        o[r] = i;
                                        c.set(a, o);
                                    });
                                    var u, A = 0, h = xs.data.queryFormSetting, d = null == h ? void 0 : h.useQueryForm, f = Ae(c);
                                    try {
                                        for(f.s(); !(u = f.n()).done;){
                                            var p, g = u.value, v = g[0], m = g[1];
                                            l[A] = {};
                                            ("edit" === t.getPageMode || "add" === t.getPageMode && d) && !1 === rt()(v).call(v, "uuid") && (l[A].jmRecordId = v);
                                            E()(p = P()(m)).call(p, function(t) {
                                                var e = S()(t, 2), n = e[0], i = e[1];
                                                a({
                                                    obj: l[A],
                                                    field: n,
                                                    value: i,
                                                    tableType: "sub",
                                                    subKey: o
                                                });
                                            });
                                            A++;
                                        }
                                    } catch (t) {
                                        f.e(t);
                                    } finally{
                                        f.f();
                                    }
                                });
                            }
                        }), r) {
                            if ("edit" === t.getPageMode) r.singleData.jmRecordId = t.dataId, r.delIds = ve;
                            else if ("add" === t.getPageMode) {
                                var o = xs.data.queryFormSetting;
                                null != o && o.useQueryForm ? (r.singleData.jmRecordId = o.idValue, r.delIds = ve) : delete r.delIds;
                            } else delete r.delIds;
                            t.saveloading = !0;
                            $http.post({
                                url: "".concat(xs.data.settings.domain, "/jmreport/form/submit"),
                                contentType: "json",
                                data: {
                                    reportId: configId,
                                    datas: r
                                },
                                success: function(e) {
                                    t.saveloading = !1;
                                    var n = xs.data.queryFormSetting;
                                    null != n && n.useQueryForm ? (t.$Message.success({
                                        content: "保存成功~"
                                    }), xs.sheet.onSettingEvent("view-search")) : (j()(e) && e.length && (t.modal.detailId = e.join(",")), t.modal.show = !0);
                                },
                                fail: function(e) {
                                    t.saveloading = !1;
                                }
                            });
                        }
                    } else t.$Message.warning({
                        content: "校验不通过"
                    });
                }
            });
        },
        handleClosePage: function() {
            window.close();
        },
        handlePrint: function() {
            xs.sheet.onSettingEvent("print_table");
        },
        handleContinue: function() {
            var t, e, n, i = window.location.search;
            new (D())(i);
            t = location.pathname.split("/");
            M()(t).call(t, "edit") && (t.pop(), t.pop());
            t = t.join("/");
            location.replace(U()(e = U()(n = "".concat(location.origin)).call(n, t)).call(e, i));
        },
        handleSkipDetail: function() {
            this.skipDetail(this.modal.detailId);
        },
        handleEidt: function() {
            var t, e, n, i = window.location.search;
            new (D())(i);
            (t = location.pathname.split("/"))[t.length - 2] = "edit";
            t = t.join("/");
            location.replace(U()(e = U()(n = "".concat(location.origin)).call(n, t)).call(e, i));
        },
        skipDetail: function(t) {
            var e, n, i, r = window.location.search;
            new (D())(r);
            e = location.pathname.split("/");
            M()(e).call(e, "edit") ? e[e.length - 2] = "detail" : (e.push("detail"), e.push(this.btoa(t)));
            e = e.join("/");
            location.replace(U()(n = U()(i = "".concat(location.origin)).call(i, e)).call(n, r));
        },
        atob: function(t) {
            function e(e) {
                return t.apply(this, arguments);
            }
            return e.toString = function() {
                return t.toString();
            }, e;
        }(function(t) {
            return this.isBtoaEncoded(t) ? atob(t) : t;
        }),
        btoa: function(t) {
            function e(e) {
                return t.apply(this, arguments);
            }
            return e.toString = function() {
                return t.toString();
            }, e;
        }(function(t) {
            return M()(t).call(t, ",") ? btoa(t) : t;
        }),
        isBtoaEncoded: function(t) {
            if ("string" != typeof t) return !1;
            if (t.length % 4 != 0) return !1;
            if (!/^[A-Za-z0-9+/]+={0,2}$/.test(t)) return !1;
            try {
                var e = atob(t);
                return !!/[\x00-\x7F]+/.test(e);
            } catch (t) {
                return !1;
            }
        }
    }
}, ye = me, we = (require("./module-1310.js"), require("./module-1311.js"), Object(ce.a)(ye, function() {
    var t = this, e = t.$createElement, n = t._self._c || e;
    return n("div", {
        staticClass: "viewApp"
    }, [
        "view" == t.mode ? n("div", {
            staticClass: "btnArea"
        }, [
            t.btn.show ? n("div", {
                staticClass: "left"
            }, [
                [
                    "add",
                    "edit"
                ].includes(t.getPageMode) ? [
                    t.btn.btnList.includes("save") ? n("i-button", {
                        attrs: {
                            loading: t.saveloading
                        },
                        on: {
                            click: t.handleSave
                        }
                    }, [
                        t.saveloading ? t._e() : n("SvgIcon", {
                            attrs: {
                                name: "save"
                            }
                        }),
                        t._v(" "),
                        n("span", [
                            t._v(t._s(t.getText()))
                        ])
                    ], 1) : t._e(),
                    t._v(" "),
                    t.btn.btnList.includes("verify") ? n("i-button", {
                        attrs: {
                            loading: t.saveloading
                        },
                        on: {
                            click: t.handleVerify
                        }
                    }, [
                        t.saveloading ? t._e() : n("SvgIcon", {
                            attrs: {
                                name: "verify"
                            }
                        }),
                        t._v(" "),
                        n("span", [
                            t._v("校验")
                        ])
                    ], 1) : t._e(),
                    t._v(" "),
                    t.btn.btnList.includes("subTable_add") ? n("i-button", {
                        attrs: {
                            disabled: !t.hitCell
                        },
                        on: {
                            click: t.handleAdd
                        }
                    }, [
                        n("SvgIcon", {
                            attrs: {
                                name: "subTable_add"
                            }
                        }),
                        n("span", [
                            t._v("新增")
                        ])
                    ], 1) : t._e(),
                    t._v(" "),
                    t.btn.btnList.includes("subTable_del") ? n("i-button", {
                        attrs: {
                            disabled: !t.hitCell
                        },
                        on: {
                            click: t.handleDel
                        }
                    }, [
                        n("SvgIcon", {
                            attrs: {
                                name: "subTable_del"
                            }
                        }),
                        n("span", [
                            t._v("删除")
                        ])
                    ], 1) : t._e()
                ] : t._e(),
                t._v(" "),
                "detail" == t.getPageMode ? n("div", {
                    staticClass: "editBtn"
                }, [
                    n("i-button", {
                        on: {
                            click: t.handleEidt
                        }
                    }, [
                        t._v("编辑")
                    ])
                ], 1) : t._e(),
                t._v(" "),
                t.isUseQueryForm ? [
                    n("span", {
                        staticClass: "line"
                    }),
                    t._v(" "),
                    t.btn.show ? n("pagination", {
                        attrs: {
                            btnList: t.btn.btnList
                        }
                    }) : t._e()
                ] : t._e()
            ], 2) : t._e(),
            t._v(" "),
            t.btn.show ? n("div", {
                staticClass: "right"
            }, [
                t.btn.btnList.includes("print") ? n("Button", {
                    on: {
                        click: t.handlePrint
                    }
                }, [
                    n("SvgIcon", {
                        attrs: {
                            name: "print"
                        }
                    }),
                    t._v(" "),
                    n("span", [
                        t._v("打印")
                    ])
                ], 1) : t._e(),
                t._v(" "),
                t.btn.btnList.includes("close") ? n("Button", {
                    on: {
                        click: t.handleClosePage
                    }
                }, [
                    n("SvgIcon", {
                        attrs: {
                            name: "close"
                        }
                    }),
                    t._v(" "),
                    n("span", [
                        t._v("关闭")
                    ])
                ], 1) : t._e()
            ], 1) : t._e()
        ]) : t._e(),
        t._v(" "),
        n("div", {
            staticClass: "mainContent"
        }, [
            t._l(t.pageConfig, function(e, i, r) {
                return [
                    "main" === i ? [
                        e.length ? n("Form", {
                            ref: "mainFormRef",
                            refInFor: !0,
                            attrs: {
                                "data-table": "main",
                                model: t.formModel.main,
                                rules: t.formRules.main
                            },
                            nativeOn: {
                                submit: function(t) {
                                    t.preventDefault();
                                }
                            }
                        }, [
                            t._l(e, function(e, i) {
                                return [
                                    n("div", {
                                        directives: [
                                            {
                                                name: "show",
                                                rawName: "v-show",
                                                value: !e.hidden,
                                                expression: "!mItem.hidden"
                                            }
                                        ],
                                        staticClass: "fillForm-box",
                                        style: e.boxStyle,
                                        on: {
                                            mousewheel: function(e) {
                                                return e.stopPropagation(), t.handleMousewheel.apply(null, arguments);
                                            }
                                        }
                                    }, [
                                        n("FormItem", {
                                            attrs: {
                                                prop: e.field
                                            }
                                        }, [
                                            n(e.component, t._g(t._b({
                                                key: e.field,
                                                tag: "component",
                                                attrs: {
                                                    clearable: t.setClearable(e),
                                                    readonly: "design" == t.mode || e.props.readonly,
                                                    disabled: "detail" == t.getPageMode || e.props.disabled,
                                                    pageMode: t.getPageMode,
                                                    isShare: t.isShare
                                                },
                                                model: {
                                                    value: t.formModel.main[e.field],
                                                    callback: function(n) {
                                                        t.$set(t.formModel.main, e.field, n);
                                                    },
                                                    expression: "formModel['main'][mItem.field]"
                                                }
                                            }, "component", e.props, !1), t.getEventHandlers(e)))
                                        ], 1)
                                    ], 1)
                                ];
                            })
                        ], 2) : t._e()
                    ] : t._e(),
                    t._v(" "),
                    "sub" === i ? [
                        Object.keys(e).length && t.subTableRenderStart() ? [
                            t._l(e, function(e, i, r) {
                                return [
                                    n("Form", {
                                        ref: "subFormRef",
                                        refInFor: !0,
                                        attrs: {
                                            model: t.formModel.sub[i],
                                            rules: t.formRules.sub[i],
                                            "data-table": "sub\\collection",
                                            "data-range": i
                                        },
                                        nativeOn: {
                                            click: function(e) {
                                                return t.handleClickForm.apply(null, arguments);
                                            },
                                            submit: function(t) {
                                                t.preventDefault();
                                            }
                                        }
                                    }, [
                                        t._l(e, function(e, r, a) {
                                            return [
                                                n("div", {
                                                    directives: [
                                                        {
                                                            name: "show",
                                                            rawName: "v-show",
                                                            value: !e.hidden,
                                                            expression: "!item.hidden"
                                                        }
                                                    ],
                                                    staticClass: "fillForm-box",
                                                    style: e.boxStyle,
                                                    attrs: {
                                                        "data-tableKey": i,
                                                        "data-recordIndex": e.recordIndex,
                                                        "data-ri": e.ri,
                                                        "data-ci": e.ci
                                                    },
                                                    on: {
                                                        mousewheel: function(e) {
                                                            return e.stopPropagation(), t.handleMousewheel.apply(null, arguments);
                                                        }
                                                    }
                                                }, [
                                                    n("FormItem", {
                                                        attrs: {
                                                            prop: e.field
                                                        }
                                                    }, [
                                                        n(e.component, t._g(t._b({
                                                            key: e.field,
                                                            tag: "component",
                                                            attrs: {
                                                                clearable: t.setClearable(e),
                                                                readonly: "design" == t.mode || e.props.readonly,
                                                                disabled: "detail" == t.getPageMode || e.props.disabled,
                                                                pageMode: t.getPageMode,
                                                                isShare: t.isShare
                                                            },
                                                            model: {
                                                                value: t.formModel.sub[i][e.field],
                                                                callback: function(n) {
                                                                    t.$set(t.formModel.sub[i], e.field, n);
                                                                },
                                                                expression: "formModel['sub'][sKey][item.field]"
                                                            }
                                                        }, "component", e.props, !1), t.getEventHandlers(e)))
                                                    ], 1),
                                                    t._v(" "),
                                                    "view" == t.mode && t.getSubTableBtnShow(i, e) ? n("div", {
                                                        staticClass: "subTableBtn"
                                                    }, [
                                                        n("SvgIcon", {
                                                            staticClass: "add",
                                                            class: {
                                                                disabled: "detail" == t.getPageMode
                                                            },
                                                            attrs: {
                                                                name: "addDB"
                                                            },
                                                            nativeOn: {
                                                                click: function(n) {
                                                                    return t.handleBtnAdd(e);
                                                                }
                                                            }
                                                        }),
                                                        t._v(" "),
                                                        n("SvgIcon", {
                                                            staticClass: "del",
                                                            class: {
                                                                disabled: "detail" == t.getPageMode
                                                            },
                                                            attrs: {
                                                                name: "delDB"
                                                            },
                                                            nativeOn: {
                                                                click: function(n) {
                                                                    return t.handleBtnDel(e);
                                                                }
                                                            }
                                                        })
                                                    ], 1) : t._e()
                                                ], 1)
                                            ];
                                        })
                                    ], 2)
                                ];
                            })
                        ] : t._e()
                    ] : t._e()
                ];
            })
        ], 2),
        t._v(" "),
        n("Modal", {
            model: {
                value: t.modal.show,
                callback: function(e) {
                    t.$set(t.modal, "show", e);
                },
                expression: "modal.show"
            }
        }, [
            n("div", {
                staticClass: "modalContentArea"
            }, [
                n("Icon", {
                    attrs: {
                        type: "ios-checkmark-circle-outline"
                    }
                }),
                t._v(" "),
                n("span", [
                    t._v("数据提交成功")
                ])
            ], 1),
            t._v(" "),
            n("div", {
                staticClass: "modalBtnArea"
            }, [
                n("Button", {
                    on: {
                        click: t.handleContinue
                    }
                }, [
                    n("SvgIcon", {
                        attrs: {
                            name: "continueFill",
                            className: "continueFillIcon"
                        }
                    }),
                    t._v(" "),
                    n("span", [
                        t._v("继续填报")
                    ])
                ], 1),
                t._v(" "),
                t.modal.detailId ? n("Button", {
                    attrs: {
                        type: "primary"
                    },
                    on: {
                        click: t.handleSkipDetail
                    }
                }, [
                    n("SvgIcon", {
                        staticClass: "skipIcon",
                        attrs: {
                            name: "skip"
                        }
                    }),
                    t._v(" "),
                    n("span", [
                        t._v("跳转详情")
                    ])
                ], 1) : t._e(),
                t._v(" "),
                n("Button", {
                    on: {
                        click: t.handleClosePage
                    }
                }, [
                    n("SvgIcon", {
                        attrs: {
                            name: "close",
                            className: "closeIcon"
                        }
                    }),
                    t._v(" "),
                    n("span", [
                        t._v("关闭页面")
                    ])
                ], 1)
            ], 1)
        ])
    ], 1);
}, [], !1, null, "944a48e0", null));
exports.a = we.exports;
