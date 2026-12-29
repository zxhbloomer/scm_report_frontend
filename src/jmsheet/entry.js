"use strict";
var _nativeDataMeasure = require("../core/data-measure.js");
var _nativeDataSelection = require("../core/data-selection.js");
var _nativeDataAccess = require("../core/data-access.js");
var _nativeDataGeometry = require("../core/data-geometry.js");
var _nativeDataPrint = require("../core/data-print.js");
var _nativeDataHit = require("../core/data-hit.js");
var _nativeDataViewport = require("../core/data-viewport.js");
var _nativeDataCommand = require("../core/data-command.js");
var _nativeDataValidationCommand = require("../core/data-validation-command.js");
var _nativeDataExpressionCommand = require("../core/data-expression-command.js");
var _nativeDataPrintInfo = require("../core/data-print-info.js");
var _nativeDataLoopBlock = require("../core/data-loop-block.js");
var _nativeDataPrintConfig = require("../core/data-print-config.js");
var _nativeDataExtent = require("../core/data-extent.js");
var _nativeDataMergeCommand = require("../core/data-merge-command.js");
var _nativeDataCellLayer = require("../core/data-cell-layer.js");
var _nativeDataMaintenance = require("../core/data-maintenance.js");
var _nativeDataFilterCommand = require("../core/data-filter-command.js");
var _nativeDataMutation = require("../core/data-mutation.js");
var _nativeDataCellText = require("../core/data-cell-text.js");
var _nativeDataSelectedText = require("../core/data-selected-text.js");
var _nativeDataVirtualClear = require("../core/data-virtual-clear.js");
var _nativeDataStructure = require("../core/data-structure-command.js");
var _nativeDataSnapshot = require("../core/data-snapshot.js");
var _nativeDataLayerRange = require("../core/data-layer-range.js");
var _nativeDataConfigCleanup = require("../core/data-config-cleanup.js");
var _nativeDataReportSave = require("../core/data-report-save.js");
__webpack_require__.r(exports);
__webpack_require__.d(exports, "spreadsheet", function() {
    return Ee;
});
var i = require("./module-1.js"), r = ()=>i && i.__esModule ? i.default : i, a = require("./module-2.js"), o = ()=>a && a.__esModule ? a.default : a, s = require("./module-9.js"), l = ()=>s && s.__esModule ? s.default : s, c = require("./module-300.js"), u = ()=>c && c.__esModule ? c.default : c, A = require("./module-0.js"), h = require("./module-29.js"), d = ()=>h && h.__esModule ? h.default : h, f = require("./module-30.js"), p = ()=>f && f.__esModule ? f.default : f, g = require("./module-31.js"), v = ()=>g && g.__esModule ? g.default : g, m = require("./module-39.js"), y = ()=>m && m.__esModule ? m.default : m, w = require("./module-40.js"), b = ()=>w && w.__esModule ? w.default : w, B = require("./module-37.js"), C = ()=>B && B.__esModule ? B.default : B, _ = require("./module-49.js"), S = ()=>_ && _.__esModule ? _.default : _, k = require("./module-50.js"), I = ()=>k && k.__esModule ? k.default : k, L = require("./module-24.js"), M = ()=>L && L.__esModule ? L.default : L, T = require("./module-16.js"), D = ()=>T && T.__esModule ? T.default : T, F = require("./module-35.js"), E = ()=>F && F.__esModule ? F.default : F, O = require("./module-19.js"), P = ()=>O && O.__esModule ? O.default : O, N = require("./module-7.js"), U = ()=>N && N.__esModule ? N.default : N, Q = require("./module-41.js"), R = ()=>Q && Q.__esModule ? Q.default : Q, H = require("./module-36.js"), j = ()=>H && H.__esModule ? H.default : H, z = require("./module-11.js"), V = ()=>z && z.__esModule ? z.default : z, G = require("./module-8.js"), W = ()=>G && G.__esModule ? G.default : G, K = require("./module-96.js"), q = ()=>K && K.__esModule ? K.default : K, X = require("./module-101.js"), Y = ()=>X && X.__esModule ? X.default : X, J = require("./module-26.js"), Z = ()=>J && J.__esModule ? J.default : J, $ = require("./module-22.js"), tt = ()=>$ && $.__esModule ? $.default : $, et = require("./module-33.js"), nt = ()=>et && et.__esModule ? et.default : et, it = require("./module-4.js"), rt = ()=>it && it.__esModule ? it.default : it, at = require("./module-46.js"), ot = ()=>at && at.__esModule ? at.default : at, st = require("./module-325.js"), lt = ()=>st && st.__esModule ? st.default : st, ct = require("./module-25.js"), ut = ()=>ct && ct.__esModule ? ct.default : ct, At = require("./module-77.js"), ht = ()=>At && At.__esModule ? At.default : At, dt = require("./module-42.js"), ft = ()=>dt && dt.__esModule ? dt.default : dt, pt = require("./module-44.js"), gt = ()=>pt && pt.__esModule ? pt.default : pt, vt = require("./module-43.js"), mt = ()=>vt && vt.__esModule ? vt.default : vt, yt = require("./module-55.js"), wt = require("../core/selector.js").Selector, bt = require("../core/scroll.js").default, xt = require("../core/history.js").History;
var Bt = require("../core/history.js").notifyHistoryChange;
function Ct(t, e) {
    var n = void 0 !== S() && I()(t) || t["@@iterator"];
    if (!n) {
        if (M()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return _t(t, e);
                var i = C()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? ft()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? _t(t, e) : void 0;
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
var _t = require("../helpers/array-like-to-array.js").default;
var St = require("../core/expression-map.js").ExpressionMap, kt = require("../core/clipboard.js").default, It = require("./module-28.js"), Lt = ()=>It && It.__esModule ? It.default : It, Mt = require("../core/filter.js").default, Tt = require("../core/sort.js").default, Dt = require("../core/auto-filter.js").default, Ft = require("./module-301.js"), Et = require("./module-82.js"), Ot = require("./module-106.js"), Pt = ()=>Ot && Ot.__esModule ? Ot.default : Ot, Nt = require("./module-21.js"), Ut = ()=>Nt && Nt.__esModule ? Nt.default : Nt, Qt = require("./module-34.js"), Rt = ()=>Qt && Qt.__esModule ? Qt.default : Qt, Ht = require("./module-45.js"), jt = require("../core/row.js").default, zt = require("../core/col.js").default, Vt = require("./module-180.js"), Gt = ()=>Vt && Vt.__esModule ? Vt.default : Vt, Wt = require("./module-15.js"), Kt = {
    phone: /^[1-9]\d{10}$/,
    email: /w+([-+.]w+)*@w+([-.]w+)*.w+([-.]w+)*/
};
var qt = require("../helpers/validation-result.js").default;
var Xt = require("../core/validator.js").default, Yt = require("../core/validation.js").default, Jt = require("../core/validations.js").default, Zt = require("./module-10.js"), $t = (require("./module-302.js"), require("./module-138.js")), te = require("./module-182.js"), ee = (require("./module-249.js"), require("./module-12.js")), ne = require("./module-609.js"), ie = ()=>ne && ne.__esModule ? ne.default : ne, re = require("./module-1459.js");
var ae = require("../core/submit-data.js").default;
var oe = require("../core/row-cleaning.js").default;
var se = require("../core/col-cleaning.js").default;
function le(t, e) {
    var n = void 0 !== S() && I()(t) || t["@@iterator"];
    if (!n) {
        if (M()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return ce(t, e);
                var i = C()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? ft()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? ce(t, e) : void 0;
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
var ce = require("../helpers/array-like-to-array.js").default;
var ue = require("../helpers/object-spread.js").ownKeys;
var Ae = require("../helpers/object-spread.js").default;
var he = require("../config/defaults.js").default;
var pe = require("../core/border-fill.js").default;
var ge = require("../core/can-paste-range.js").default;
var ve = require("../core/paste-range.js").default;
var me = require("../core/cut-range.js").default;
var ye = require("../core/cell-border.js").default;
var we = require("../core/border.js").default;
var Be = function() {
    return o()(function t(e, n) {
        r()(this, t);
        this.settings = Et.a.merge(he, n || {});
        this.isSubmitForm = 0;
        this.name = e || "sheet";
        this.dicts = [];
        this.freeze = [
            0,
            0
        ];
        this.styles = [];
        this.merges = new Ft.a;
        this.rows = new jt(this.settings.row);
        this.cols = new zt(this.settings.col);
        this.validations = new Jt;
        this.hyperlinks = {};
        this.comments = {};
        this.repeatRange = this.settings.repeatRange;
        this.selector = new wt;
        this.scroll = new bt;
        this.history = new xt;
        this.clipboard = new kt;
        this.autoFilter = new Dt;
        this.change = function() {};
        this.saveData = function() {};
        this.exceptRowSet = new (q());
        this.sortedRowMap = new (Y());
        this.unsortedRowMap = new (Y());
        this.expressionCellInfo = null;
        this.freezeLineColor = "rgb(185, 185, 185)";
        this.markData = [];
        this.printDegree = 1;
        this.printPaperWidth = 0;
        this.printPaperHeight = 0;
        this.dbExpression = new St(this.settings.dbexps);
        this.deleteEvent = function() {};
        this.loopBlockList = [];
        this.zonedEditionList = [];
        this.fixedPrintHeadRows = [];
        this.fixedPrintTailRows = [];
        this.completeBlankRowList = [];
        this.hiddenCells = [];
        this.hidden = {
            rows: [],
            cols: []
        };
        this.recordSubTableOrCollection = {
            group: [],
            record: [],
            range: []
        };
        this.findInfo = {
            text: "",
            index: -1,
            matchArr: [],
            selector: {}
        };
        this.fillFormInfo = {
            layout: {
                direction: "horizontal",
                width: 200,
                height: 45
            }
        };
        this.isPrintLandscape = !1;
        this.displayConfig = {};
        this.printConfig = {
            paper: "A4",
            width: 210,
            height: 297,
            definition: 1,
            isBackend: !1,
            marginX: 10,
            marginY: 10,
            layout: "portrait",
            printCallBackUrl: ""
        };
        this.updatePrintConfig();
        this.allRange = {};
        this.currentPageSize = 10;
        this.fillFormToolbar = {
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
        };
        this.rpbar = {
            show: !0,
            pageSize: "",
            btnList: []
        };
    }, [
        {
            key: "getExpressionData",
            value: function() {
                return _nativeDataExpressionCommand.getExpressionData(this, ...arguments);
            }
        },
        {
            key: "setExpressionData",
            value: function(t) {
                return _nativeDataExpressionCommand.setExpressionData(this, ...arguments);
            }
        },
        {
            key: "resetExpression",
            value: function() {
                return _nativeDataExpressionCommand.resetExpression(this, ...arguments);
            }
        },
        {
            key: "addExpression",
            value: function(t) {
                return _nativeDataExpressionCommand.addExpression(this, ...arguments);
            }
        },
        {
            key: "getExpRealValue",
            value: function(t) {
                return _nativeDataExpressionCommand.getExpRealValue(this, ...arguments);
            }
        },
        {
            key: "addValidation",
            value: function(t, e, n) {
                return _nativeDataValidationCommand.addValidation(this, ...arguments);
            }
        },
        {
            key: "removeValidation",
            value: function() {
                return _nativeDataValidationCommand.removeValidation(this, ...arguments);
            }
        },
        {
            key: "getSelectedValidator",
            value: function() {
                return _nativeDataValidationCommand.getSelectedValidator(this, ...arguments);
            }
        },
        {
            key: "getSelectedValidation",
            value: function() {
                return _nativeDataValidationCommand.getSelectedValidation(this, ...arguments);
            }
        },
        {
            key: "canUndo",
            value: function() {
                return _nativeDataCommand.canUndo(this, ...arguments);
            }
        },
        {
            key: "canRedo",
            value: function() {
                return _nativeDataCommand.canRedo(this, ...arguments);
            }
        },
        {
            key: "undo",
            value: function() {
                return _nativeDataCommand.undo(this, ...arguments);
            }
        },
        {
            key: "redo",
            value: function() {
                return _nativeDataCommand.redo(this, ...arguments);
            }
        },
        {
            key: "copy",
            value: function() {
                return _nativeDataCommand.copy(this, ...arguments);
            }
        },
        {
            key: "cut",
            value: function() {
                return _nativeDataCommand.cut(this, ...arguments);
            }
        },
        {
            key: "paste",
            value: function() {
                var t = this, e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "all", n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {}, i = this.clipboard, r = this.selector;
                return !i.isClear() && !!ge.call(this, i.range, r.range, n) && (this.changeData(function() {
                    i.isCopy() ? ve.call(t, i.range, r.range, e) : i.isCut() && me.call(t, i.range, r.range);
                }), !0);
            }
        },
        {
            key: "autofill",
            value: function(t, e) {
                var n = this, i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function() {}, r = this.selector.range;
                return !!ge.call(this, r, t, i) && (this.changeData(function() {
                    ve.call(n, r, t, e, !0);
                }), !0);
            }
        },
        {
            key: "clearClipboard",
            value: function() {
                return _nativeDataCommand.clearClipboard(this, ...arguments);
            }
        },
        {
            key: "calSelectedRangeByEnd",
            value: function(p0, p1) {
                return _nativeDataSelection.calSelectedRangeByEnd(this, ...arguments);
            }
        },
        {
            key: "calSelectedRangeByStart",
            value: function(p0, p1) {
                return _nativeDataSelection.calSelectedRangeByStart(this, ...arguments);
            }
        },
        {
            key: "saveJsonData",
            value: function(t) {
                return _nativeDataReportSave.saveJsonData(this, ...arguments);
            }
        },
        {
            key: "getReportSaveData",
            value: function(t) {
                return _nativeDataReportSave.getReportSaveData(this, ...arguments);
            }
        },
        {
            key: "getDbCodeByText",
            value: function(t) {
                return _nativeDataMaintenance.getDbCodeByText(this, ...arguments);
            }
        },
        {
            key: "handleCompleteBlankRowList",
            value: function(t) {
                return _nativeDataVirtualClear.handleCompleteBlankRowList(this, ...arguments);
            }
        },
        {
            key: "clearVirtualCellByIndex",
            value: function(t, e, n) {
                return _nativeDataVirtualClear.clearVirtualCellByIndex(this, ...arguments);
            }
        },
        {
            key: "clearVirtualCell",
            value: function(t, e, n, i) {
                return _nativeDataVirtualClear.clearVirtualCell(this, ...arguments);
            }
        },
        {
            key: "clearRowVirtualCell",
            value: function(t, e) {
                return _nativeDataVirtualClear.clearRowVirtualCell(this, ...arguments);
            }
        },
        {
            key: "handleLayerVirtualCellRange",
            value: function(t, e) {
                return _nativeDataLayerRange.handleLayerVirtualCellRange(this, ...arguments);
            }
        },
        {
            key: "printPage",
            value: function(t, e, n) {
                new $t.a(t, this, "screen").print2020(e, n);
            }
        },
        {
            key: "printPageAll",
            value: function(t, e, n) {
                new $t.a(t, this, "all").addQueryParam(n).print2020(e);
            }
        },
        {
            key: "printPageTable",
            value: function(t, e, n) {
                new $t.a(t, this, "all").addQueryParam(n).printTable(e);
            }
        },
        {
            key: "exportAllAsImage",
            value: function(t, e, n) {
                new $t.a(t, this, "all").addQueryParam(n).exportImage(e);
            }
        },
        {
            key: "printPageArea",
            value: function(t, e) {
                new $t.a(t, this, "area").print(e);
            }
        },
        {
            key: "saveAsPdf",
            value: function(t, e) {
                var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "online.pdf", i = arguments.length > 3 ? arguments[3] : void 0;
                new $t.a(t, this, "all").addQueryParam(i).pdf2020(e, n);
            }
        },
        {
            key: "setSelectedCellAttr",
            value: function(t, e, n) {
                var i = this;
                this.changeData(function() {
                    var r = i.selector, a = i.styles, o = i.rows;
                    if ("merge" === t) e ? xs.sheet.vmUiDesign.mergeCellModalShow({
                        data: i
                    }) : i.unmerge();
                    else if ("border" === t) we.call(i, e), pe.call(i);
                    else if ("formula" === t) {
                        var s = r.ri, l = r.ci, c = r.range;
                        if (r.multiple()) {
                            var u = r.size(), A = P()(u, 2), h = A[0], d = A[1], f = c.sri, p = c.sci, g = c.eri, v = c.eci;
                            if (h > 1) for(var m = p; m <= v; m += 1){
                                var y, w;
                                o.getCellOrNew(g + 1, m).text = rt()(y = rt()(w = "=".concat(e, "(")).call(w, Object(Ht.e)(m, f), ":")).call(y, Object(Ht.e)(m, g), ")");
                            }
                            else if (d > 1) {
                                var b, x;
                                o.getCellOrNew(s, v + 1).text = rt()(b = rt()(x = "=".concat(e, "(")).call(x, Object(Ht.e)(p, s), ":")).call(b, Object(Ht.e)(v, s), ")");
                            }
                        } else {
                            o.getCellOrNew(s, l).text = "=".concat(e, "()");
                        }
                    } else r.range.each(function(r, s) {
                        var l = o.getCellOrNew(r, s), c = {};
                        if (void 0 !== l.style && (c = Et.a.cloneDeep(a[l.style])), "format" === t) n && 1 != n(c.format) || (c.format = e, l.style = i.addStyle(c));
                        else if ("font-bold" === t || "font-italic" === t || "font-name" === t || "font-size" === t) {
                            var u = {};
                            u[t.split("-")[1]] = e;
                            c.font = R()(c.font || {}, u);
                            l.style = i.addStyle(c);
                        } else "strike" === t || "textwrap" === t || "underline" === t || "align" === t || "valign" === t ? !l.lineStart && l.text && (c[t] = e, l.style = i.addStyle(c)) : "color" !== t && "bgcolor" !== t || (c[t] = e, l.style = i.addStyle(c));
                    });
                });
            }
        },
        {
            key: "setSelectedCellText",
            value: function(t) {
                return _nativeDataSelectedText.setSelectedCellText(this, ...arguments);
            }
        },
        {
            key: "getSelectedCell",
            value: function() {
                return _nativeDataAccess.getSelectedCell(this, ...arguments);
            }
        },
        {
            key: "xyInSelectedRect",
            value: function(p0, p1) {
                return _nativeDataGeometry.xyInSelectedRect(this, ...arguments);
            }
        },
        {
            key: "getSelectedRect",
            value: function() {
                return _nativeDataGeometry.getSelectedRect(this, ...arguments);
            }
        },
        {
            key: "getClipboardRect",
            value: function() {
                return _nativeDataGeometry.getClipboardRect(this, ...arguments);
            }
        },
        {
            key: "getRealDataCellRange",
            value: function() {
                return _nativeDataExtent.getRealDataCellRange(this, ...arguments);
            }
        },
        {
            key: "getDataBeginLineHeight",
            value: function() {
                return _nativeDataExtent.getDataBeginLineHeight(this, ...arguments);
            }
        },
        {
            key: "getRCPosition",
            value: function(p0, p1) {
                return _nativeDataGeometry.getRCPosition(this, ...arguments);
            }
        },
        {
            key: "getSelectRect",
            value: function() {
                return _nativeDataGeometry.getSelectRect(this, ...arguments);
            }
        },
        {
            key: "getMaxCellIndex",
            value: function(p0) {
                return _nativeDataMeasure.getMaxCellIndex(arguments[0]);
            }
        },
        {
            key: "getDataWidth",
            value: function() {
                return _nativeDataExtent.getDataWidth(this, ...arguments);
            }
        },
        {
            key: "setAllRange",
            value: function(t) {
                return _nativeDataMaintenance.setAllRange(this, ...arguments);
            }
        },
        {
            key: "getDataRect",
            value: function() {
                return _nativeDataExtent.getDataRect(this, ...arguments);
            }
        },
        {
            key: "getSelectArea",
            value: function() {
                return _nativeDataGeometry.getSelectArea(this, ...arguments);
            }
        },
        {
            key: "getAllCellRange",
            value: function(p0) {
                return _nativeDataGeometry.getAllCellRange(this, ...arguments);
            }
        },
        {
            key: "getRect",
            value: function(p0) {
                return _nativeDataGeometry.getRect(this, ...arguments);
            }
        },
        {
            key: "getCellRectByXY",
            value: function(p0, p1) {
                return _nativeDataHit.getCellRectByXY(this, ...arguments);
            }
        },
        {
            key: "getCellPositionByXy",
            value: function(p0, p1) {
                return _nativeDataHit.getCellPositionByXy(this, ...arguments);
            }
        },
        {
            key: "isSignleSelected",
            value: function() {
                return _nativeDataAccess.isSignleSelected(this, ...arguments);
            }
        },
        {
            key: "isMergeCellAddRightBorder",
            value: function(p0, p1, p2) {
                return _nativeDataAccess.isMergeCellAddRightBorder(this, ...arguments);
            }
        },
        {
            key: "canUnmerge",
            value: function() {
                return _nativeDataMergeCommand.canUnmerge(this, ...arguments);
            }
        },
        {
            key: "merge",
            value: function() {
                return _nativeDataMergeCommand.merge(this, ...arguments);
            }
        },
        {
            key: "unmerge",
            value: function() {
                return _nativeDataMergeCommand.unmerge(this, ...arguments);
            }
        },
        {
            key: "canAutofilter",
            value: function() {
                return _nativeDataFilterCommand.canAutofilter(this, ...arguments);
            }
        },
        {
            key: "autofilter",
            value: function() {
                return _nativeDataFilterCommand.autofilter(this, ...arguments);
            }
        },
        {
            key: "setAutoFilter",
            value: function(p0, p1, p2, p3) {
                return _nativeDataFilterCommand.setAutoFilter(this, ...arguments);
            }
        },
        {
            key: "resetAutoFilter",
            value: function() {
                return _nativeDataFilterCommand.resetAutoFilter(this, ...arguments);
            }
        },
        {
            key: "deleteCell",
            value: function() {
                return _nativeDataMutation.deleteCell(this, ...arguments);
            }
        },
        {
            key: "deleteConfig",
            value: function() {
                return _nativeDataConfigCleanup.deleteConfig(this, ...arguments);
            }
        },
        {
            key: "insert",
            value: function(t) {
                return _nativeDataStructure.insert(this, ...arguments);
            }
        },
        {
            key: "delete",
            value: function(t) {
                return _nativeDataStructure.deleteSelection(this, ...arguments);
            }
        },
        {
            key: "scrollx",
            value: function(p0, p1) {
                return _nativeDataGeometry.scrollx(this, ...arguments);
            }
        },
        {
            key: "scrolly",
            value: function(p0, p1) {
                return _nativeDataGeometry.scrolly(this, ...arguments);
            }
        },
        {
            key: "cellRect",
            value: function(p0, p1, p2) {
                return _nativeDataGeometry.cellRect(this, ...arguments);
            }
        },
        {
            key: "getCell",
            value: function(p0, p1) {
                return _nativeDataAccess.getCell(this, ...arguments);
            }
        },
        {
            key: "getCellOrMergeCell",
            value: function(p0, p1) {
                return _nativeDataAccess.getCellOrMergeCell(this, ...arguments);
            }
        },
        {
            key: "setCustomCell",
            value: function(p0, p1, p2) {
                return _nativeDataAccess.setCustomCell(this, ...arguments);
            }
        },
        {
            key: "getCellTextOrDefault",
            value: function(p0, p1) {
                return _nativeDataAccess.getCellTextOrDefault(this, ...arguments);
            }
        },
        {
            key: "getCellStyle",
            value: function(p0, p1) {
                return _nativeDataAccess.getCellStyle(this, ...arguments);
            }
        },
        {
            key: "getCellStyleOrDefault",
            value: function(p0, p1) {
                return _nativeDataAccess.getCellStyleOrDefault(this, ...arguments);
            }
        },
        {
            key: "getLinkCellColor",
            value: function(p0) {
                return _nativeDataAccess.getLinkCellColor(this, ...arguments);
            }
        },
        {
            key: "getSelectedCellStyle",
            value: function() {
                return _nativeDataAccess.getSelectedCellStyle(this, ...arguments);
            }
        },
        {
            key: "setCellText",
            value: function(t, e, n, i) {
                return _nativeDataCellText.setCellText(this, ...arguments);
            }
        },
        {
            key: "freezeIsActive",
            value: function() {
                return _nativeDataViewport.freezeIsActive(this, ...arguments);
            }
        },
        {
            key: "setFreeze",
            value: function(t, e) {
                return _nativeDataViewport.setFreeze(this, ...arguments);
            }
        },
        {
            key: "freezeTotalWidth",
            value: function() {
                return _nativeDataMeasure.freezeTotalWidth(this, ...arguments);
            }
        },
        {
            key: "freezeTotalHeight",
            value: function() {
                return _nativeDataMeasure.freezeTotalHeight(this, ...arguments);
            }
        },
        {
            key: "setRowHeight",
            value: function(t, e) {
                return _nativeDataViewport.setRowHeight(this, ...arguments);
            }
        },
        {
            key: "setColWidth",
            value: function(t, e) {
                return _nativeDataViewport.setColWidth(this, ...arguments);
            }
        },
        {
            key: "viewHeight",
            value: function() {
                return _nativeDataViewport.viewHeight(this, ...arguments);
            }
        },
        {
            key: "viewWidth",
            value: function() {
                return _nativeDataViewport.viewWidth(this, ...arguments);
            }
        },
        {
            key: "canvasHeight",
            value: function() {
                return _nativeDataViewport.canvasHeight(this, ...arguments);
            }
        },
        {
            key: "canvasWidth",
            value: function() {
                return _nativeDataViewport.canvasWidth(this, ...arguments);
            }
        },
        {
            key: "freezeViewRange",
            value: function() {
                return _nativeDataViewport.freezeViewRange(this, ...arguments);
            }
        },
        {
            key: "exceptRowTotalHeight",
            value: function(p0, p1) {
                return _nativeDataMeasure.exceptRowTotalHeight(this, ...arguments);
            }
        },
        {
            key: "getEndRowIndex",
            value: function(p0, p1) {
                return _nativeDataMeasure.getEndRowIndex(this, ...arguments);
            }
        },
        {
            key: "getEndColIndex",
            value: function(p0, p1) {
                return _nativeDataMeasure.getEndColIndex(this, ...arguments);
            }
        },
        {
            key: "viewRange",
            value: function() {
                return _nativeDataViewport.viewRange(this, ...arguments);
            }
        },
        {
            key: "viewPrintRange",
            value: function() {
                return _nativeDataViewport.viewPrintRange(this, ...arguments);
            }
        },
        {
            key: "eachMergesInView",
            value: function(t, e) {
                return _nativeDataViewport.eachMergesInView(this, ...arguments);
            }
        },
        {
            key: "rowEach",
            value: function(p0, p1, p2) {
                return _nativeDataMeasure.rowEach(this, ...arguments);
            }
        },
        {
            key: "colEach",
            value: function(p0, p1, p2) {
                return _nativeDataMeasure.colEach(this, ...arguments);
            }
        },
        {
            key: "defaultStyle",
            value: function() {
                return _nativeDataMeasure.defaultStyle(this, ...arguments);
            }
        },
        {
            key: "addStyle",
            value: function(p0) {
                return _nativeDataMeasure.addStyle(this, ...arguments);
            }
        },
        {
            key: "addCellLayerConfig",
            value: function(t, e, n) {
                return _nativeDataCellLayer.addCellLayerConfig(this, ...arguments);
            }
        },
        {
            key: "getCellLayerConfig",
            value: function(t) {
                return _nativeDataCellLayer.getCellLayerConfig(this, ...arguments);
            }
        },
        {
            key: "changeData",
            value: function(t) {
                return _nativeDataMutation.changeData(this, ...arguments);
            }
        },
        {
            key: "setData",
            value: function(t) {
                return _nativeDataSnapshot.setData(this, ...arguments);
            }
        },
        {
            key: "getData",
            value: function() {
                return _nativeDataSnapshot.getData(this, ...arguments);
            }
        },
        {
            key: "changePrintDegree",
            value: function(p0) {
                return _nativeDataPrint.changePrintDegree(this, ...arguments);
            }
        },
        {
            key: "removeCell",
            value: function(t, e) {
                return _nativeDataMaintenance.removeCell(this, ...arguments);
            }
        },
        {
            key: "calcEndRowNum",
            value: function(p0, p1) {
                return _nativeDataPrint.calcEndRowNum(this, ...arguments);
            }
        },
        {
            key: "calcAllHeight",
            value: function(p0, p1) {
                return _nativeDataPrint.calcAllHeight(this, ...arguments);
            }
        },
        {
            key: "calcBackendRange",
            value: function(p0, p1) {
                return _nativeDataPrint.calcBackendRange(this, ...arguments);
            }
        },
        {
            key: "changeElHeight",
            value: function(p0) {
                return _nativeDataPrint.changeElHeight(this, ...arguments);
            }
        },
        {
            key: "changeElWidth",
            value: function(p0) {
                return _nativeDataPrint.changeElWidth(this, ...arguments);
            }
        },
        {
            key: "setPrintPaperInfo",
            value: function(p0, p1) {
                return _nativeDataPrint.setPrintPaperInfo(this, ...arguments);
            }
        },
        {
            key: "getPrintPaperInfo",
            value: function() {
                return _nativeDataPrintInfo.getPrintPaperInfo(this, ...arguments);
            }
        },
        {
            key: "getRealPrintSize",
            value: function() {
                return _nativeDataPrintInfo.getRealPrintSize(this, ...arguments);
            }
        },
        {
            key: "getRealPrintSizeOld",
            value: function() {
                return _nativeDataPrintInfo.getRealPrintSizeOld(this, ...arguments);
            }
        },
        {
            key: "getRealPdfSize",
            value: function() {
                return _nativeDataPrintInfo.getRealPdfSize(this, ...arguments);
            }
        },
        {
            key: "getRealPdfSizeOld",
            value: function() {
                return _nativeDataPrintInfo.getRealPdfSizeOld(this, ...arguments);
            }
        },
        {
            key: "getNextLoopBlockIndex",
            value: function(t) {
                return _nativeDataLoopBlock.getNextLoopBlockIndex(this, ...arguments);
            }
        },
        {
            key: "cancleLoopBlock",
            value: function(t, e) {
                return _nativeDataLoopBlock.cancleLoopBlock(this, ...arguments);
            }
        },
        {
            key: "addLoopBlock",
            value: function(t, e) {
                return _nativeDataLoopBlock.addLoopBlock(this, ...arguments);
            }
        },
        {
            key: "isDuplicateLoopBlock",
            value: function(t, e) {
                return _nativeDataLoopBlock.isDuplicateLoopBlock(this, ...arguments);
            }
        },
        {
            key: "onePointInArea",
            value: function(t, e, n, i, r, a) {
                return _nativeDataLoopBlock.onePointInArea(this, ...arguments);
            }
        },
        {
            key: "viewPrintPaperRange",
            value: function(t, e) {
                return _nativeDataLayerRange.viewPrintPaperRange(this, ...arguments);
            }
        },
        {
            key: "getLayerCellIndex",
            value: function(t) {
                return _nativeDataCellLayer.getLayerCellIndex(this, ...arguments);
            }
        },
        {
            key: "clearMerge",
            value: function() {
                return _nativeDataMergeCommand.clearMerge(this, ...arguments);
            }
        },
        {
            key: "clearUndefinedRow",
            value: function() {
                return _nativeDataMaintenance.clearUndefinedRow(this, ...arguments);
            }
        },
        {
            key: "updatePrintConfig",
            value: function(t) {
                return _nativeDataPrintConfig.updatePrintConfig(this, ...arguments);
            }
        },
        {
            key: "getPxPrintSize",
            value: function() {
                return _nativeDataPrintConfig.getPxPrintSize(this, ...arguments);
            }
        },
        {
            key: "getCellLayerSizeByCol",
            value: function(t) {
                return _nativeDataCellLayer.getCellLayerSizeByCol(this, ...arguments);
            }
        },
        {
            key: "handleCellLayerSize",
            value: function(t, e, n, i) {
                return _nativeDataCellLayer.handleCellLayerSize(this, ...arguments);
            }
        },
        {
            key: "getCellLayerSizeByRow",
            value: function(t) {
                return _nativeDataCellLayer.getCellLayerSizeByRow(this, ...arguments);
            }
        },
        {
            key: "changeDisplayConfigSize",
            value: function(t, e, n) {
                return _nativeDataPrintConfig.changeDisplayConfigSize(this, ...arguments);
            }
        },
        {
            key: "updateDataSettings",
            value: function(t, e) {
                return _nativeDataPrintConfig.updateDataSettings(this, ...arguments);
            }
        },
        {
            key: "updateRpBarData",
            value: function(t) {
                return _nativeDataPrintConfig.updateRpBarData(this, ...arguments);
            }
        },
        {
            key: "getDefaultPageSize",
            value: function() {
                return _nativeDataPrintConfig.getDefaultPageSize(this, ...arguments);
            }
        },
        {
            key: "getCurrentPageSize",
            value: function() {
                return _nativeDataPrintConfig.getCurrentPageSize(this, ...arguments);
            }
        },
        {
            key: "getRowHeight",
            value: function(t) {
                return _nativeDataPrintConfig.getRowHeight(this, ...arguments);
            }
        },
        {
            key: "setFixedPrintRows",
            value: function(t, e) {
                return _nativeDataMaintenance.setFixedPrintRows(this, ...arguments);
            }
        },
        {
            key: "clearFixedPrintRows",
            value: function(t) {
                return _nativeDataMaintenance.clearFixedPrintRows(this, ...arguments);
            }
        }
    ]);
}(), Ce = require("./module-317.js"), _e = (require("./module-1359.js"), require("./module-250.js")), Se = ()=>_e && _e.__esModule ? _e.default : _e, ke = {
    name: "SvgIcon",
    props: {
        name: {
            type: String,
            required: !0
        },
        className: {
            type: String,
            default: ""
        }
    },
    computed: {
        iconName: function() {
            return "#sheet-svg-icon-".concat(this.name);
        },
        svgClass: function() {
            return "sheet-svg-icon sheet-svg-icon-".concat(this.name, " ") + this.className;
        }
    }
}, Ie = (require("./module-1360.js"), require("./module-20.js")), Le = Object(Ie.a)(ke, function() {
    var t = this, e = t.$createElement, n = t._self._c || e;
    return n("svg", {
        class: t.svgClass,
        attrs: {
            "aria-hidden": "true"
        }
    }, [
        n("use", {
            attrs: {
                "xlink:href": t.iconName
            }
        })
    ]);
}, [], !1, null, "ab1c7200", null).exports;
Vue.component("SvgIcon", Le);
var Me, Te, De = require("./module-1361.js");
Me = De;
l()(Te = u()(Me).call(Me)).call(Te, Me);
var Fe = function() {
    return o()(function t(e) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        r()(this, t);
        x.spreadsheet.isLimitUse = this.isLimitUse = !1;
        var i = e;
        "string" == typeof e && (i = document.querySelector(e));
        this.data = new Be("sheet1", n);
        var a = Object(A.b)("div", "".concat(Zt.a)).on("contextmenu", function(t) {
            return t.preventDefault();
        });
        i.appendChild(a.el);
        this.sheet = new Ce.a(a, this.data);
    }, [
        {
            key: "loadData",
            value: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return console.log("================================================", t), this.sheet.loadData(t, e), this;
            }
        },
        {
            key: "getData",
            value: function() {
                return this.data.getData();
            }
        },
        {
            key: "validate",
            value: function() {
                return this.data.validations.errors.size <= 0;
            }
        },
        {
            key: "change",
            value: function(t) {
                return this.data.change = t, this;
            }
        },
        {
            key: "onSave",
            value: function(t) {
                return this.data.saveData = t, this;
            }
        },
        {
            key: "trigger",
            value: function(t) {
                "save" === t && this.sheet.saveReportData();
            }
        },
        {
            key: "getSaveData",
            value: function() {
                return this.sheet.getReportSaveData();
            }
        },
        {
            key: "tip",
            value: function(t) {
                this.sheet.custTip(t);
            }
        },
        {
            key: "onAddChart",
            value: function(t) {
                return this.sheet.onAddChart = t, this;
            }
        },
        {
            key: "onUploadExcel",
            value: function(t) {
                return this.sheet.onUploadExcel = t, this;
            }
        },
        {
            key: "onExportExcelPage",
            value: function(t) {
                return this.sheet.onExportExcelPage = t, this;
            }
        },
        {
            key: "onExportExcelAll",
            value: function(t) {
                return this.sheet.onExportExcelAll = t, this;
            }
        },
        {
            key: "onExportBigDataExcel",
            value: function(t) {
                return this.sheet.onExportBigDataExcel = t, this;
            }
        },
        {
            key: "onLoopBlockChooseDbCode",
            value: function(t) {
                return this.sheet.onLoopBlockChooseDbCode = t, this;
            }
        },
        {
            key: "onSelectChart",
            value: function(t) {
                return this.sheet.onSelectChart = t, this;
            }
        },
        {
            key: "onChartDelete",
            value: function(t) {
                return this.sheet.onChartDelete = t, this;
            }
        },
        {
            key: "onClickChart",
            value: function(t) {
                return this.sheet.onClickChart = t, this;
            }
        },
        {
            key: "addChart",
            value: function(t, e, n) {
                this.sheet.addChart(t, e, n);
            }
        },
        {
            key: "registerMap",
            value: function(t, e) {
                Se().registerMap(t, e);
            }
        },
        {
            key: "refreshChart",
            value: function(t) {
                this.sheet.refreshSelectedChart(t);
            }
        },
        {
            key: "updateChart",
            value: function(t, e) {
                this.sheet.updateChartById(t, e);
            }
        },
        {
            key: "updateChartBackground",
            value: function(t, e) {
                this.sheet.updateChartBackground(t, e);
            }
        },
        {
            key: "refreshChartData",
            value: function(t, e) {
                this.sheet.refreshChartData(t, e);
            }
        },
        {
            key: "updateLayerOffset",
            value: function(t, e) {
                this.sheet.updateLayerOffset(t, e);
            }
        },
        {
            key: "updateChartExtData",
            value: function(t, e) {
                this.sheet.updateChartExtData(t, e);
            }
        },
        {
            key: "onChartDbClick",
            value: function(t) {
                return this.sheet.dbClickChart = t, this;
            }
        },
        {
            key: "getPrintCanvas",
            value: function(t) {
                return this.sheet.getPrintCanvas(t);
            }
        },
        {
            key: "getLayerBase64",
            value: function() {
                return this.sheet.getLayerBase64();
            }
        },
        {
            key: "setExpData",
            value: function(t) {
                this.data.setExpressionData(t);
            }
        },
        {
            key: "onSettingEvent",
            value: function(t) {
                return this.sheet.onSettingEvent = t, this;
            }
        },
        {
            key: "setBackground",
            value: function(t) {
                this.sheet.setBackground(t);
            }
        },
        {
            key: "onCellExpress",
            value: function(t) {
                return this.sheet.onCellExpress = t, this;
            }
        },
        {
            key: "setSelectCellExpress",
            value: function(t) {
                this.sheet.setSelectCellExpress(t);
            }
        },
        {
            key: "cellText",
            value: function(t, e, n) {
                return this.sheet.cellText(t, e, n);
            }
        },
        {
            key: "cellProp",
            value: function(t, e, n) {
                return this.sheet.cellProp(t, e, n);
            }
        },
        {
            key: "exportPdf",
            value: function(t) {
                this.sheet.exportPdf(t);
            }
        },
        {
            key: "printByQuery",
            value: function(t, e) {
                this.sheet.printByQuery(t, e);
            }
        },
        {
            key: "onValidate",
            value: function(t) {
                return this.sheet.onValidate = t, this;
            }
        },
        {
            key: "updateEditor",
            value: function(t) {
                this.sheet.updateEditor(t);
            }
        },
        {
            key: "render",
            value: function() {
                this.sheet.renderTable();
            }
        },
        {
            key: "updatePrintConfig",
            value: function(t) {
                this.data.updatePrintConfig(t);
                this.sheet.renderTable();
            }
        },
        {
            key: "getAllChartInfo",
            value: function() {
                return this.sheet.getAllChartInfo();
            }
        },
        {
            key: "getPageInfo",
            value: function() {
                return this.sheet.getPageInfo();
            }
        },
        {
            key: "getLayerList",
            value: function() {
                return this.sheet.layerList;
            }
        },
        {
            key: "updateLayerList",
            value: function(t) {
                this.sheet.updateLayerList(t);
            }
        },
        {
            key: "updateOptions",
            value: function(t, e) {
                this.data.updateDataSettings(t, e);
                this.sheet.renderTable();
            }
        },
        {
            key: "setViewButton",
            value: function(t) {
                this.data.updateRpBarData(t);
            }
        },
        {
            key: "updateCellSize",
            value: function(t) {
                this.sheet.updateCellSize(t);
            }
        },
        {
            key: "batchUpdateCellSize",
            value: function(t) {
                this.sheet.batchUpdateCellSize(t);
            }
        },
        {
            key: "getCanvas",
            value: function() {
                return this.sheet.getCanvas();
            }
        },
        {
            key: "updateTotalRecord",
            value: function(t) {
                this.sheet.updateTotalRecord(t);
            }
        },
        {
            key: "watchScreenInnerWidth",
            value: function(t) {
                return this.sheet.getScreenInnerWidth = t, t();
            }
        }
    ], [
        {
            key: "locale",
            value: function(t, e) {
                Object(Wt.a)(t, e);
            }
        }
    ]);
}(), Ee = function(t) {
    return new Fe(t, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {});
};
window && (window.x = window.x || {}, window.x.spreadsheet = Ee, window.x.spreadsheet.locale = function(t, e) {
    return Object(Wt.a)(t, e);
}, window.x.spreadsheet_xxtoken = "e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg==");
exports.default = Fe;

window.__jmInteractionActionsTest = require('./module-317.js');
